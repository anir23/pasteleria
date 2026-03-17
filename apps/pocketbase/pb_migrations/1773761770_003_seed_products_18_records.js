/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("products");

  const record0 = new Record(collection);
    record0.set("name", "Pastel de Chocolate Personalizado");
    record0.set("description", "Delicioso pastel de chocolate con decoraci\u00f3n personalizada a tu gusto");
    record0.set("price", 35);
    record0.set("category", "Pasteles Personalizados");
    record0.set("active", true);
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
    record1.set("name", "Pastel de Vainilla Personalizado");
    record1.set("description", "Suave pastel de vainilla con dise\u00f1o \u00fanico personalizado");
    record1.set("price", 32);
    record1.set("category", "Pasteles Personalizados");
    record1.set("active", true);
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
    record2.set("name", "Pastel de Fresa Personalizado");
    record2.set("description", "Fresco pastel de fresa con decoraciones personalizadas");
    record2.set("price", 38);
    record2.set("category", "Pasteles Personalizados");
    record2.set("active", true);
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
    record3.set("name", "Pastel de Pistacho Personalizado");
    record3.set("description", "Elegante pastel de pistacho con acabado personalizado");
    record3.set("price", 40);
    record3.set("category", "Pasteles Personalizados");
    record3.set("active", true);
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
    record4.set("name", "Pastel de Lemon Cake Personalizado");
    record4.set("description", "Refrescante pastel de lim\u00f3n con decoraci\u00f3n a medida");
    record4.set("price", 36);
    record4.set("category", "Pasteles Personalizados");
    record4.set("active", true);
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
    record5.set("name", "Chocoflan Cl\u00e1sico");
    record5.set("description", "Combinaci\u00f3n perfecta de flan y chocolate derretido");
    record5.set("price", 18);
    record5.set("category", "Chocoflanes");
    record5.set("active", true);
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
    record6.set("name", "Chocoflan de Caramelo");
    record6.set("description", "Chocoflan con toque de caramelo dulce");
    record6.set("price", 20);
    record6.set("category", "Chocoflanes");
    record6.set("active", true);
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
    record7.set("name", "Chocoflan Premium");
    record7.set("description", "Chocoflan con chocolate belga de alta calidad");
    record7.set("price", 22);
    record7.set("category", "Chocoflanes");
    record7.set("active", true);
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
    record8.set("name", "Quequito de Chocolate");
    record8.set("description", "Peque\u00f1o y delicioso quequito de chocolate");
    record8.set("price", 8);
    record8.set("category", "Quequitos");
    record8.set("active", true);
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
    record9.set("name", "Quequito de Vainilla");
    record9.set("description", "Suave quequito de vainilla cl\u00e1sico");
    record9.set("price", 7);
    record9.set("category", "Quequitos");
    record9.set("active", true);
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
    record10.set("name", "Quequito de Ar\u00e1ndano");
    record10.set("description", "Quequito con ar\u00e1ndanos frescos");
    record10.set("price", 9);
    record10.set("category", "Quequitos");
    record10.set("active", true);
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
    record11.set("name", "Dona de Chocolate");
    record11.set("description", "Dona glaseada con chocolate");
    record11.set("price", 5);
    record11.set("category", "Donas");
    record11.set("active", true);
  try {
    app.save(record11);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record12 = new Record(collection);
    record12.set("name", "Dona de Fresa");
    record12.set("description", "Dona glaseada con sabor a fresa");
    record12.set("price", 5);
    record12.set("category", "Donas");
    record12.set("active", true);
  try {
    app.save(record12);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record13 = new Record(collection);
    record13.set("name", "Dona de Vainilla");
    record13.set("description", "Dona cl\u00e1sica glaseada de vainilla");
    record13.set("price", 5);
    record13.set("category", "Donas");
    record13.set("active", true);
  try {
    app.save(record13);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record14 = new Record(collection);
    record14.set("name", "Dona Rellena de Crema");
    record14.set("description", "Dona rellena de crema pastelera");
    record14.set("price", 6);
    record14.set("category", "Donas");
    record14.set("active", true);
  try {
    app.save(record14);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record15 = new Record(collection);
    record15.set("name", "Panqueque de Chocolate");
    record15.set("description", "Panqueque esponjoso con chocolate");
    record15.set("price", 12);
    record15.set("category", "Panqueques");
    record15.set("active", true);
  try {
    app.save(record15);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record16 = new Record(collection);
    record16.set("name", "Panqueque de Frutas");
    record16.set("description", "Panqueque con frutas frescas");
    record16.set("price", 14);
    record16.set("category", "Panqueques");
    record16.set("active", true);
  try {
    app.save(record16);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record17 = new Record(collection);
    record17.set("name", "Panqueque de Nutella");
    record17.set("description", "Panqueque relleno de Nutella");
    record17.set("price", 13);
    record17.set("category", "Panqueques");
    record17.set("active", true);
  try {
    app.save(record17);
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
