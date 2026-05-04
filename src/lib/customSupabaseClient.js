// Supabase-shaped facade backed by PocketBase. Lets every existing
// `supabase.from('foo').select(...)` / `supabase.auth.*` call site keep
// working while the data layer is actually PocketBase under the hood.
import PocketBase from 'pocketbase';

const PB_URL = import.meta.env.VITE_PB_URL || 'http://127.0.0.1:8090';
export const pb = new PocketBase(PB_URL);

const ADMIN_AUTH_COLLECTION = '_superusers';

// PocketBase uses `created` / `updated`; consumer code expects Supabase's
// `created_at` / `updated_at`. Translate field names in both directions.
const FIELD_ALIASES = { created_at: 'created', updated_at: 'updated' };
const aliasField = (f) => FIELD_ALIASES[f] || f;
const aliasFilter = (s) =>
  Object.entries(FIELD_ALIASES).reduce(
    (acc, [from, to]) => acc.replace(new RegExp(`\\b${from}\\b`, 'g'), to),
    s,
  );
const decorateRecord = (r) => {
  if (!r || typeof r !== 'object') return r;
  return { ...r, created_at: r.created, updated_at: r.updated };
};

const wrapUser = (record, token) => ({
  id: record?.id,
  email: record?.email,
  ...record,
  access_token: token,
});

const sessionFromAuthStore = () => {
  if (!pb.authStore.isValid) return null;
  const record = pb.authStore.record;
  return {
    user: wrapUser(record, pb.authStore.token),
    access_token: pb.authStore.token,
  };
};

class TableQuery {
  constructor(table) {
    this.table = table;
    this.filters = [];
    this.sort = null;
    this._mode = null;          // 'select' | 'insert' | 'update' | 'delete'
    this._mutationData = null;
    this._returnSingle = false;
  }

  // --- query starters ---
  select() { if (this._mode == null) this._mode = 'select'; return this; }
  insert(records) {
    this._mode = 'insert';
    this._mutationData = Array.isArray(records) ? records : [records];
    return this;
  }
  update(data) { this._mode = 'update'; this._mutationData = data; return this; }
  delete()     { this._mode = 'delete'; return this; }

  // --- filters/sort ---
  eq(field, value)  { this.filters.push({ field: aliasField(field), op: '=',  value }); return this; }
  neq(field, value) { this.filters.push({ field: aliasField(field), op: '!=', value }); return this; }
  order(field, opts = {}) {
    this.sort = (opts.ascending === false ? '-' : '+') + aliasField(field);
    return this;
  }
  single() { this._returnSingle = true; return this._exec(); }

  // make await without .single() resolve too
  then(onResolve, onReject) { return this._exec().then(onResolve, onReject); }

  _filter() {
    return this.filters
      .map(f => `${f.field} ${f.op} ${typeof f.value === 'string' ? `'${f.value.replace(/'/g, "\\'")}'` : f.value}`)
      .join(' && ');
  }

  async _exec() {
    const collection = pb.collection(this.table);
    const filter = aliasFilter(this._filter());
    try {
      if (this._mode === 'insert') {
        const created = [];
        for (const r of this._mutationData) created.push(decorateRecord(await collection.create(r)));
        return { data: this._returnSingle ? created[0] : created, error: null };
      }

      if (this._mode === 'update') {
        const records = await collection.getFullList({ filter });
        const updated = [];
        for (const r of records) updated.push(decorateRecord(await collection.update(r.id, this._mutationData)));
        return { data: updated, error: null };
      }

      if (this._mode === 'delete') {
        const records = await collection.getFullList({ filter });
        for (const r of records) await collection.delete(r.id);
        return { data: null, error: null };
      }

      // select (default)
      if (this._returnSingle) {
        try {
          const data = decorateRecord(await collection.getFirstListItem(filter || ''));
          return { data, error: null };
        } catch (err) {
          if (err?.status === 404) return { data: null, error: { message: 'Not found', code: 'PGRST116' } };
          throw err;
        }
      }
      const data = (await collection.getFullList({
        filter,
        sort: this.sort || undefined,
      })).map(decorateRecord);
      return { data, error: null };
    } catch (err) {
      return { data: null, error: { message: err?.message || 'Request failed', original: err } };
    }
  }
}

export const supabase = {
  from: (table) => new TableQuery(table),

  auth: {
    async getSession() {
      return { data: { session: sessionFromAuthStore() }, error: null };
    },
    onAuthStateChange(callback) {
      const unsub = pb.authStore.onChange(() => callback('AUTH_CHANGE', sessionFromAuthStore()));
      // Fire once with current state so listeners initialize
      Promise.resolve().then(() => callback('INITIAL_SESSION', sessionFromAuthStore()));
      return { data: { subscription: { unsubscribe: unsub } } };
    },
    async signInWithPassword({ email, password }) {
      try {
        const result = await pb.collection(ADMIN_AUTH_COLLECTION).authWithPassword(email, password);
        return {
          data: {
            user: wrapUser(result.record, result.token),
            session: { user: result.record, access_token: result.token },
          },
          error: null,
        };
      } catch (err) {
        return { data: null, error: { message: err?.message || 'Invalid email or password.' } };
      }
    },
    async signOut() {
      pb.authStore.clear();
      return { error: null };
    },
  },

  functions: {
    async invoke(name) {
      console.warn(`[pb-shim] functions.invoke('${name}') is a no-op until /api endpoints are wired up.`);
      return { data: null, error: null };
    },
  },

  storage: {
    from(bucket) {
      return {
        async upload() {
          console.warn(`[pb-shim] storage.from('${bucket}').upload not yet wired to PocketBase files.`);
          return { data: null, error: { message: 'storage uploads disabled in shim' } };
        },
        getPublicUrl() { return { data: { publicUrl: '' } }; },
      };
    },
  },
};

export const customSupabaseClient = supabase;
export default supabase;
