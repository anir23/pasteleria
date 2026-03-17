/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("customization_options");

  const record0 = new Record(collection);
    record0.set("type", "sabor");
    record0.set("name", "Chocolate");
    record0.set("value", "chocolate");
    record0.set("price_modifier", 0);
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("type", "sabor");
    record1.set("name", "Vainilla");
    record1.set("value", "vainilla");
    record1.set("price_modifier", 0);
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.set("type", "sabor");
    record2.set("name", "Fresa");
    record2.set("value", "fresa");
    record2.set("price_modifier", 0);
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.set("type", "sabor");
    record3.set("name", "Pistacho");
    record3.set("value", "pistacho");
    record3.set("price_modifier", 0);
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record4 = new Record(collection);
    record4.set("type", "sabor");
    record4.set("name", "Lemon Cake");
    record4.set("value", "lemon_cake");
    record4.set("price_modifier", 0);
  try {
    app.save(record4);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record5 = new Record(collection);
    record5.set("type", "tama\u00f1o");
    record5.set("name", "Peque\u00f1o");
    record5.set("value", "pequeno");
    record5.set("price_modifier", 0);
  try {
    app.save(record5);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record6 = new Record(collection);
    record6.set("type", "tama\u00f1o");
    record6.set("name", "Mediano");
    record6.set("value", "mediano");
    record6.set("price_modifier", 5);
  try {
    app.save(record6);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record7 = new Record(collection);
    record7.set("type", "tama\u00f1o");
    record7.set("name", "Grande");
    record7.set("value", "grande");
    record7.set("price_modifier", 10);
  try {
    app.save(record7);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record8 = new Record(collection);
    record8.set("type", "decoraci\u00f3n");
    record8.set("name", "B\u00e1sica");
    record8.set("value", "basica");
    record8.set("price_modifier", 0);
  try {
    app.save(record8);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record9 = new Record(collection);
    record9.set("type", "decoraci\u00f3n");
    record9.set("name", "Flores");
    record9.set("value", "flores");
    record9.set("price_modifier", 8);
  try {
    app.save(record9);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record10 = new Record(collection);
    record10.set("type", "decoraci\u00f3n");
    record10.set("name", "Fondant");
    record10.set("value", "fondant");
    record10.set("price_modifier", 15);
  try {
    app.save(record10);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record11 = new Record(collection);
    record11.set("type", "decoraci\u00f3n");
    record11.set("name", "Premium");
    record11.set("value", "premium");
    record11.set("price_modifier", 25);
  try {
    app.save(record11);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})
