// Menu data shared by the shop (browser) and the server (Node).
// Each row: id, category, name, price in rupees, vegetarian?, Unsplash photo id.
// To change a photo, replace its id with the part of any Unsplash photo URL that
// follows https://images.unsplash.com/ (it starts with "photo-").
export const MENU=[
 ['b1','burger','Classic smash burger',149,true,'photo-1568901346375-23c9450c58cd'],
 ['b3','burger','Classic cheese burger',179,true,'photo-1550547660-d9450f859349'],
 ['b2','burger','Double cheese chicken burger',229,false,'photo-1553979459-d2229ba7433b'],
 ['b4','burger','Crispy chicken burger',199,false,'photo-1606755962773-d324e0a13086'],
 ['b5','burger','Veg aloo tikki burger',119,true,'photo-1520072959219-c595dc870360'],
 ['f1','fries','Salted golden fries',99,true,'photo-1573080496219-bb080dd4f877'],
 ['f2','fries','Peri peri fries',129,true,'photo-1630384060421-cb20d0e0649d'],
 ['f3','fries','Cheesy loaded fries',169,true,'photo-1541592106381-b31e9677c0e5'],
 ['p1','pizza','Margherita pizza',249,true,'photo-1574071318508-1cdbab80d002'],
 ['p2','pizza','Farmhouse pizza',299,true,'photo-1513104890138-7c749659a591'],
 ['p3','pizza','Pepperoni pizza',349,false,'photo-1628840042765-356cda07504e'],
 ['pa1','pasta','White sauce pasta',199,true,'photo-1621996346565-e3dbc646d9a9'],
 ['pa2','pasta','Red sauce pasta',189,true,'photo-1551183053-bf91a1d81141'],
 ['pa3','pasta','Chicken pasta',239,false,'photo-1473093295043-cdd812d0e601'],
 ['n1','snack','Loaded nachos',179,true,'photo-1582169296194-e4d644c48063'],
 ['n2','snack','Paneer tikka bites',219,true,'photo-1567188040759-fb8a883dc6d8'],
 ['n3','snack','Chicken popcorn',199,false,'photo-1626645738196-c2a7c87a8f58'],
 ['s1','shake','Caramel shake',159,true,'photo-1572490122747-3968b75cc699'],
 ['s2','shake','Cold coffee',169,true,'photo-1517701604599-bb29b565090c'],
 ['s3','shake','Chocolate shake',159,true,'photo-1572802419224-296b0aeee0d9'],
 ['d1','donut','Chocolate donut',89,true,'photo-1551024601-bec78aea704b'],
 ['d2','donut','Honey glazed donut',79,true,'photo-1533910534207-90f31029a78e'],
 ['d3','donut','Strawberry donut',89,true,'photo-1514517521153-1be72277b32f'],
 ['c1','cafe','Fresh garden salad',149,true,'photo-1512621776951-a57141f2eefd'],
 ['c2','cafe','Blueberry pancakes',189,true,'photo-1528207776546-365bb710ee93'],
 ['c3','cafe','Chocolate fudge cake',169,true,'photo-1578985545062-69928b1d9587']
].map(([id,kind,name,price,veg,img])=>({id,kind,name,price,veg,img,available:true}));
export const photo=(img,w=640)=>`https://images.unsplash.com/${img}?auto=format&fit=crop&w=${w}&h=${Math.round(w*.75)}&q=70`;
export const STEPS=['Order placed','Cooking','On the way','Delivered'];
export const fee=sub=>sub===0||sub>=399?0:39;
