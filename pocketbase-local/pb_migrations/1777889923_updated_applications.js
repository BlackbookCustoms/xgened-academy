/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2689671926")

  // add field
  collection.fields.addAt(39, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text359306529",
    "max": 0,
    "min": 0,
    "name": "recommender_1_name",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(40, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text3580162046",
    "max": 0,
    "min": 0,
    "name": "recommender_1_relationship",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(41, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text3775818589",
    "max": 0,
    "min": 0,
    "name": "recommender_1_phone",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(42, new Field({
    "exceptDomains": null,
    "help": "",
    "hidden": false,
    "id": "email1121157364",
    "name": "recommender_1_email",
    "onlyDomains": null,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "email"
  }))

  // add field
  collection.fields.addAt(43, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text2482956175",
    "max": 0,
    "min": 0,
    "name": "recommender_2_name",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(44, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text2835728933",
    "max": 0,
    "min": 0,
    "name": "recommender_2_relationship",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(45, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text3504763328",
    "max": 0,
    "min": 0,
    "name": "recommender_2_phone",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(46, new Field({
    "exceptDomains": null,
    "help": "",
    "hidden": false,
    "id": "email1933285993",
    "name": "recommender_2_email",
    "onlyDomains": null,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "email"
  }))

  // add field
  collection.fields.addAt(47, new Field({
    "exceptDomains": null,
    "help": "",
    "hidden": false,
    "id": "url3460805003",
    "name": "video_testimonial_url",
    "onlyDomains": null,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "url"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2689671926")

  // remove field
  collection.fields.removeById("text359306529")

  // remove field
  collection.fields.removeById("text3580162046")

  // remove field
  collection.fields.removeById("text3775818589")

  // remove field
  collection.fields.removeById("email1121157364")

  // remove field
  collection.fields.removeById("text2482956175")

  // remove field
  collection.fields.removeById("text2835728933")

  // remove field
  collection.fields.removeById("text3504763328")

  // remove field
  collection.fields.removeById("email1933285993")

  // remove field
  collection.fields.removeById("url3460805003")

  return app.save(collection)
})
