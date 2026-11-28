"""Menu, transcribed from assets/menu PDFs (24 Nov 2026). Item: (price in S/ or None, name_en, desc_en, name_es, desc_es)."""
DAILY_PRICE = 40
DAILY = {
 "en": [("Starter", "Ash Reshteh soup: beans, chickpeas, lentils, herbs and noodles, topped with yogurt and crispy onions."),
        ("Entrée", "Choice of Chelo Kabab (lentil kabab with rice, grilled tomatoes and onions) or any item from the main courses."),
        ("Sides", "Salad, yogurt or pickles."), ("Drink", "Lemonade."),
        ("Closer", "Persian Bah Bah black tea with cardamom and rose petals, served with dates and walnuts.")],
 "es": [("Entrada", "Sopa Ash Reshteh: frijoles, garbanzos, lentejas, hierbas y fideos, con yogur y cebolla crocante."),
        ("Segundo", "A elección Chelo Kabab (kabab de lentejas con arroz, tomate y cebolla a la parrilla) o cualquier plato de Platos Principales."),
        ("Acompañamiento", "Ensalada, yogur o encurtidos."), ("Bebida", "Limonada."),
        ("Cierre", "Té negro persa estilo Bah Bah con cardamomo y pétalos de rosa, servido con dátiles y nueces.")],
}
MAINS = [
 (30,"Fesenjoon","Pomegranate stew with peanuts and eggplant, with rice.","Fesenjoon","Guiso de granada con maní y berenjena, con arroz."),
 (30,"Nazy's Ghormeh Sabzi","Herbal stew with kidney beans and soy chunks, with rice.","Ghormeh Sabzi de Nazy","Guiso de hierbas con frijoles rojos y trozos de soya, con arroz."),
 (30,"Bademjoon","Eggplant and split peas in tomato sauce, with rice.","Bademjoon","Berenjena y arvejas partidas en salsa de tomate, con arroz."),
 (30,"Persian Pasta","Spicy spaghetti with mushrooms and tomato sauce.","Pasta Persa","Espagueti picante con champiñones y salsa de tomate."),
]
SOUPS = [
 (25,"Ash Reshteh Soup","Beans, chickpeas, lentils, herbs and noodles.","Sopa Ash Reshteh","Frijoles, garbanzos, lentejas, hierbas y fideos."),
 (20,"Khorak Loobia Soup","Bean and potato soup in tomato sauce.","Sopa Khorak Loobia","Sopa de frijoles y papa en salsa de tomate."),
 (30,"Mali's Heavenly Salad","Tarwi (lupini beans), yogurt, blueberries, apples, walnuts, honey + bread.","Ensalada Celestial de Mali","Tarwi (chocho), yogur, arándanos, manzanas, nueces, miel + pan."),
]
SANDWICHES = [
 (25,"Kookoo Sabzi","Persian frittata with eggs, herbs, barberries and turmeric sauce, tomatoes + potato chip crisps.","Kookoo Sabzi","Frittata persa de huevos, hierbas, agracejo, salsa de cúrcuma, tomate + chips de papa."),
 (25,"Falafel Fuerte","With maca sauce, tomatoes and pickles + potato chip crisps.","Falafel Fuerte","Con salsa de maca, tomate y encurtidos + chips de papa."),
 (25,"Spicy Avocado Burrito","Avocado, tomato chili beans, rice and Peruvian corn, wrapped in 2 tortillas + potato chip crisps.","Burrito Picante de Palta","Palta, frijoles con tomate y ají, arroz y choclo, envueltos en 2 tortillas + chips de papa."),
 (30,"Kabab Wrap","Lentil kabab, onions, parsley and tomato sauce in tortillas + potato chip crisps.","Wrap de Kabab","Kabab de lentejas, cebolla, perejil y salsa de tomate en tortillas + chips de papa."),
 (25,"Noon Panir Sabzi","Cheese, butter, cucumbers, tomatoes, walnuts and fresh herbs + potato chip crisps.","Noon Panir Sabzi","Queso, mantequilla, pepinos, tomate, nueces y hierbas frescas + chips de papa."),
 (25,"Mom's Tuna","Tuna filet, mayonnaise, cucumbers, walnuts and lemon juice + potato chip crisps.","El Atún de Mamá","Filete de atún, mayonesa, pepinos, nueces y jugo de limón + chips de papa."),
]
BREAKFAST = [
 (35,"Royal Persian Breakfast and Tea","Eggs with tomatoes + a tray of bread, cheese, butter, honey, jam, walnuts, grapes.","Desayuno Persa Real con Té","Huevos con tomate + una bandeja de pan, queso, mantequilla, miel, mermelada, nueces, uvas."),
 (25,"Breakfast Burrito","With eggs, beans, rice and tomato sauce.","Burrito de Desayuno","Con huevos, frijoles, arroz y salsa de tomate."),
 (25,"Noon Panir Sabzi and Tea","Bread, cheese, butter and fresh herbs.","Noon Panir Sabzi con Té","Pan, queso, mantequilla y hierbas frescas."),
 (25,"Yogurt & Granola","","Yogur con Granola",""),
 (20,"Fruit Salad","Assorted fresh fruits.","Ensalada de Frutas","Frutas frescas variadas."),
]
DESSERTS = [
 (20,"Baklava","Layered filo pastry with butter, syrup, chopped walnuts and pistachios.","Baklava","Postre de capas de masa filo con mantequilla, almíbar, nueces y pistachos picados."),
 (25,"Pistachio Cheesecake","","Cheesecake de Pistacho",""),
 (10,"Kolompeh","Traditional Persian cookie filled with dates and walnuts.","Kolompeh","Galleta persa tradicional rellena de dátiles y nueces."),
 (15,"Sholeh Zard","Traditional Persian rice dessert made with butter, almonds, saffron and rose water distilled from petals, both imported.","Sholeh Zard","Postre tradicional persa a base de arroz con mantequilla, almendras, azafrán persa y agua de rosas destilada de pétalos, ambos importados."),
 (9,"Ranginak","Date truffle made with wheat flour, butter, almonds, dates and coconut powder.","Ranginak","Trufa de dátil hecha con harina de trigo, mantequilla, almendras, dátiles y coco en polvo."),
 (10,"Afsaneh's Date and Walnut Cake","","Torta de Dátiles y Nueces de Afsaneh",""),
]
COFFEE_TEA = [
 (10,"Espresso","","Espresso",""),(12,"Americano","","Americano",""),(15,"Latte","","Latte",""),(15,"Cappuccino","","Cappuccino",""),
 (15,"Bah Bah Tea","Black tea, cardamom, rose petals.","Té Bah Bah","Té negro, cardamomo, pétalos de rosa."),
 (15,"Andean Tea","Caffeine-free. Fresh local herbs.","Té Andino","Sin cafeína. Hierbas frescas locales."),
 (10,"Imaginnate","Caffeine-free herbal tea with muña, coca leaf and pansy.","Imaginnate","Infusión de hierbas sin cafeína con muña, hoja de coca y pensamiento."),
]
DRINKS = [
 (15,"Doogh","Traditional Persian yogurt drink with water, dried mint and a pinch of salt. Not carbonated.","Doogh","Bebida tradicional persa de yogur, agua, menta seca y un toque de sal. Sin gas."),
 (10,"Lemonade","","Limonada",""),(15,"Milk Shakes","Banana, mango or strawberry.","Batidos de Leche","Plátano, mango o fresa."),
 (15,"Juices","Orange, mango or papaya.","Jugos","Naranja, mango o papaya."),(10,"Coca Cola","","Coca Cola",""),(5,"Water","","Agua",""),
 (25,"Wine","Red or white.","Vino","Tinto o blanco."),(35,"Sangria","Pitcher with fresh fruits.","Sangría","Jarra con frutas frescas."),
 (20,"Michelada","Mexican-style beer with a gourmet mix.","Michelada","Cerveza estilo mexicano con mezcla gourmet."),(12,"Beer","","Cerveza",""),
]
# (key, title_en, title_es, items)
SECTIONS = [("mains","Main courses","Platos principales",MAINS),("soups","Soups and salads","Sopas y ensaladas",SOUPS),
 ("sandwiches","Sandwiches","Sándwiches",SANDWICHES),("breakfast","Breakfast, all day","Desayunos, todo el día",BREAKFAST),
 ("desserts","Desserts","Postres",DESSERTS),("coffee","Coffee and tea","Café y té",COFFEE_TEA),("drinks","Drinks","Bebidas",DRINKS)]
