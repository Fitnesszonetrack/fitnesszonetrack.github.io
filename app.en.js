{const WEB=true;
 
const FOODS_RAW = [
['chk','Grilled skinless chicken breast','pr',165,31,0,3.6,0,130,10,60,260,'m','M'],
['thi','Grilled skinless chicken thigh','pr',179,24.8,0,8.2,0,120,10,60,240,'m','M'],
['tur','Grilled turkey breast','pr',147,30.1,0,2.1,0,120,10,60,240,'bm','M'],
['bee','Grilled lean beef','pr',180,29,0,6.9,0,120,10,60,220,'m','M'],
['min','Lean minced beef','pr',217,26.1,0,11.8,0,110,10,60,200,'m','M'],
['lam','Cooked lean lamb','pr',191,28.3,0,7.7,0,110,10,60,200,'m','M'],
['ham','Grilled white fish (hamour or similar)','pr',118,24.8,0,1.3,0,150,10,80,300,'m','F'],
['kan','Grilled kingfish','pr',158,23.6,0,6.3,0,140,10,70,250,'m','F'],
['sal','Grilled salmon','pr',206,22.1,0,12.4,0,130,10,70,220,'m','F'],
['tun','Tuna in water (drained)','pr',116,25.5,0,0.8,0,100,10,50,200,'bm','F'],
['sar','Canned sardines (drained)','pr',208,24.6,0,11.5,0,90,10,50,160,'m','F'],
['shr','Cooked shrimp','pr',99,24,0.2,0.3,0,130,10,60,250,'m','F'],
['egg','Boiled whole egg','pr',155,12.6,1.1,10.6,0,100,50,50,200,'b','E','egg',50],
['egw','Cooked egg white','pr',52,10.9,0.7,0.2,0,99,33,33,264,'b','E','white',33],
['tof','Firm tofu','pr',144,17.3,2.8,8.7,2.3,150,10,80,250,'m','Y'],
['why','Whey protein (powder)','pr',400,78,8,6,0,30,5,15,45,'s','D~','scoop',30],
['grk','Low-fat Greek yogurt','da',59,10.2,3.6,0.4,0,170,10,100,300,'bs','D'],
['yog','Low-fat yogurt','da',63,5.3,7,1.6,0,170,10,100,300,'bs','D'],
['lab','Labneh','da',160,8,5,12,0,40,10,20,90,'b','D~'],
['cot','Cottage cheese','da',81,10.4,4.8,2.3,0,110,10,50,250,'bs','D'],
['hal','Halloumi cheese','da',320,22,2,25,0,40,10,20,80,'b','D'],
['fet','Feta cheese','da',265,14.2,3.9,21.5,0,30,10,20,70,'b','D'],
['mlk','Low-fat milk','da',42,3.4,5,1,0,240,20,120,400,'bs','D','cup',240],
['mlw','Whole milk','da',61,3.2,4.8,3.3,0,240,20,120,400,'bs','D','cup',240],
['lbn','Laban (buttermilk)','da',40,3.3,4.8,0.9,0,240,20,120,400,'ms','D','cup',240],
['ric','Cooked white rice','st',130,2.7,28.2,0.3,0.4,180,10,50,400,'m',''],
['brr','Cooked brown rice','st',123,2.7,25.6,1,1.6,180,10,50,400,'m',''],
['oat','Oats (dry)','st',379,13.2,67.7,6.5,10.1,50,5,20,110,'b','G'],
['brd','Brown bread slices','st',252,12.5,42.7,3.5,6,60,30,30,150,'b','G','slice',30],
['ptw','Brown Arabic bread','st',262,9.8,55.9,1.7,6.1,60,15,30,180,'bm','G','loaf',60],
['khb','White Arabic bread','st',275,9.1,55.7,1.2,2.2,60,15,30,180,'bm','G','loaf',60],
['pot','Boiled or baked potato','st',87,1.9,20.1,0.1,1.8,220,10,80,500,'m',''],
['swp','Baked sweet potato','st',90,2,20.7,0.2,3.3,200,10,80,450,'m',''],
['pas','Cooked pasta','st',158,5.8,30.9,0.9,1.8,170,10,60,350,'m','G'],
['qui','Cooked quinoa','st',120,4.4,21.3,1.9,2.8,180,10,60,350,'m',''],
['bul','Cooked bulgur','st',83,3.1,18.6,0.2,4.5,190,10,80,400,'m','G'],
['crn','Boiled corn','st',96,3.4,21,1.5,2.4,150,10,60,300,'m',''],
['flk','Corn flakes (unsweetened)','st',357,7.5,84,0.4,3.3,40,5,20,90,'b',''],
['len','Cooked lentils','lg',116,9,20.1,0.4,7.9,170,10,60,320,'m','L'],
['chp','Boiled chickpeas','lg',164,8.9,27.4,2.6,7.6,130,10,50,260,'m','L'],
['ful','Foul medames (no oil)','lg',110,7.6,19.7,0.4,5.4,150,10,60,300,'bm','L'],
['kid','Cooked red kidney beans','lg',127,8.7,22.8,0.5,6.4,150,10,60,280,'m','L'],
['pea','Cooked peas','lg',84,5.4,15.6,0.2,5.5,120,10,50,250,'m','L'],
['hum','Hummus with tahini','lg',166,7.9,14.3,9.6,6,60,10,30,120,'b','LS'],
['tom','Tomatoes','vg',18,0.9,3.9,0.2,1.2,120,10,80,200,'bm',''],
['cuc','Cucumber','vg',15,0.7,3.6,0.1,0.5,120,10,80,200,'bm',''],
['let','Lettuce','vg',17,1.2,3.3,0.3,2.1,80,10,60,150,'bm',''],
['roc','Arugula','vg',25,2.6,3.7,0.7,1.6,40,10,30,80,'bm',''],
['pep','Bell pepper','vg',26,1,6,0.3,2.1,100,10,60,180,'bm',''],
['car','Carrots','vg',41,0.9,9.6,0.2,2.8,100,10,60,180,'m',''],
['bro','Cooked broccoli','vg',35,2.4,7.2,0.4,3.3,120,10,80,220,'m',''],
['spi','Cooked spinach','vg',23,3,3.8,0.3,2.4,120,10,80,220,'m',''],
['zuc','Cooked zucchini','vg',15,1.1,2.7,0.4,1,130,10,80,250,'m',''],
['egp','Grilled eggplant','vg',35,0.8,8.7,0.2,2.5,120,10,80,220,'m',''],
['okr','Cooked okra','vg',22,1.9,4.5,0.2,2.5,130,10,80,220,'m',''],
['cau','Cooked cauliflower','vg',23,1.8,4.1,0.5,2.3,130,10,80,220,'m',''],
['gre','Cooked green beans','vg',35,1.9,7.9,0.3,3.2,120,10,80,220,'m',''],
['cab','Cabbage','vg',25,1.3,5.8,0.1,2.5,100,10,60,200,'m',''],
['mus','Mushrooms','vg',22,3.1,3.3,0.3,1,90,10,60,180,'bm',''],
['oni','Onion','vg',40,1.1,9.3,0.1,1.7,40,10,20,80,'m',''],
['apl','Apple','fr',52,0.3,13.8,0.2,2.4,180,90,90,270,'bs','','piece',180],
['ban','Banana','fr',89,1.1,22.8,0.3,2.6,120,60,60,240,'bs','','piece',120],
['ora','Orange','fr',47,0.9,11.8,0.1,2.4,140,70,70,280,'bs','','piece',140],
['dat','Dates (pitted)','fr',282,2.5,75,0.4,8,24,8,8,56,'bs','','date',8],
['grp','Grapes','fr',69,0.7,18.1,0.2,0.9,120,10,60,200,'s',''],
['str','Strawberries','fr',32,0.7,7.7,0.3,2,150,10,80,250,'bs',''],
['blu','Blueberries','fr',57,0.7,14.5,0.3,2.4,100,10,50,200,'bs',''],
['wat','Watermelon','fr',30,0.6,7.6,0.2,0.4,250,10,120,400,'s',''],
['man','Mango','fr',60,0.8,15,0.4,1.6,150,10,80,250,'s',''],
['pom','Pomegranate','fr',83,1.7,18.7,1.2,4,100,10,60,180,'s',''],
['gua','Guava','fr',68,2.6,14.3,1,5.4,130,10,60,250,'s',''],
['kiw','Kiwi','fr',61,1.1,14.7,0.5,3,140,70,70,210,'bs','','piece',70],
['pin','Pineapple','fr',50,0.5,13.1,0.1,1.4,150,10,80,250,'s',''],
['per','Pear','fr',57,0.4,15.2,0.1,3.1,170,85,85,170,'s','','piece',170],
['pap','Papaya','fr',43,0.5,10.8,0.3,1.7,150,10,80,250,'bs',''],
['oil','Olive oil','ft',884,0,0,100,0,10,5,5,25,'bm','','tsp',5],
['alm','Almonds','ft',579,21.2,21.6,49.9,12.5,25,5,10,45,'bs','N'],
['wal','Walnuts','ft',654,15.2,13.7,65.2,6.7,25,5,10,45,'bs','N'],
['cas','Cashews','ft',553,18.2,30.2,43.9,3.3,25,5,10,45,'s','N'],
['pis','Pistachios','ft',560,20.2,27.2,45.3,10.6,25,5,10,45,'s','N'],
['pnt','Peanuts','ft',567,25.8,16.1,49.2,8.5,25,5,10,45,'s','NL'],
['pnb','Peanut butter','ft',598,22.2,22.3,51.4,5,16,4,8,40,'bs','NL','tbsp',16],
['tah','Tahini','ft',595,17,21.2,53.8,9.3,15,5,5,35,'bm','S','tbsp',15],
['avo','Avocado','ft',160,2,8.5,14.7,6.7,70,10,30,150,'bm',''],
['olv','Olives','ft',116,0.8,6,10.9,1.6,30,5,15,60,'b',''],
['chi','Chia seeds','ft',486,16.5,42.1,30.7,34.4,15,5,5,30,'bs',''],
 
['x_mac','Chicken machboos','ds',165,9.5,19,5.5,0.8,400,50,50,900,'','M~'],
['x_kab','Meat kabsa','ds',184,9,19,8,0.8,400,50,50,900,'','M~'],
['x_har','Harees','ds',110,6.5,13,3.5,1.6,300,50,50,700,'','MG~'],
['x_bal','Balaleet','ds',190,5,30,5.5,0.8,200,50,50,500,'','EG~'],
['x_fou','Foul with oil','ds',130,7,17,3.8,5,250,50,50,500,'','L~'],
['x_lso','Lentil soup','ds',59,3.5,8.5,1.2,1.8,250,50,50,600,'','L~','bowl',250],
['x_shw','Chicken shawarma (sandwich)','ds',209,12,20,9,1.2,220,20,50,500,'','MG~','sandwich',220],
['x_fal','Fried falafel','ds',333,13.3,31.8,17.8,5,68,17,17,250,'','L','piece',17],
['x_sam','Fried samosa','ds',300,8,30,16.5,2,80,40,40,400,'','G~','piece',40],
['x_brg','Beef burger in a bun','ds',253,13,30,9,1.5,200,20,50,500,'','MG~','piece',200],
['x_piz','Cheese pizza','ds',266,11.4,33.3,9.7,2.3,107,107,107,640,'','GD','slice',107],
['x_fri','French fries','ds',312,3.4,41.4,14.7,3.8,117,10,30,300,'',''],
['x_luq','Luqaimat','ds',338,5,48,14,1,60,15,15,250,'','G~','piece',15],
['x_cro','Croissant','ds',406,8.2,45.8,21,2.6,57,57,57,171,'','GDE','piece',57],
['x_chc','Dark chocolate 70 to 85%','ds',598,7.8,45.9,42.6,10.9,20,5,5,100,'','D'],
['x_crp','Potato chips','ds',536,7,53,34.6,4.8,28,7,7,150,'',''],
['x_hon','Honey','ds',304,0.3,82.4,0,0.2,21,7,7,60,'','','tbsp',21],
['x_sug','Sugar','ds',387,0,100,0,0,4,4,4,60,'','','tsp',4],
['x_kar','Karak tea with milk and sugar','ds',55,1.6,8,1.8,0,200,50,50,600,'','D~','cup',200],
['x_cof','Black or Arabic coffee, no sugar','ds',1,0.1,0,0,0,200,50,50,600,'','','cup',200],
['x_col','Sugary soft drink','ds',42,0,10.6,0,0,330,10,100,700,'','','can',330],
['x_ojc','Orange juice','ds',45,0.7,10.4,0.2,0.2,250,10,100,500,'','','cup',250]
];
const GROUPS={pr:'Protein foods',da:'Milk and cheese',st:'Starches and grains',lg:'Legumes',vg:'Vegetables',fr:'Fruit',ft:'Healthy fats and nuts',ds:'Dishes and drinks (logging only)',cu:'Foods you added'};
const mkFood=r=>({id:r[0],n:r[1],g:r[2],k:r[3],p:r[4],c:r[5],t:r[6],b:r[7],por:r[8],st:r[9],mn:r[10],mx:r[11],m:r[12]||'',fl:r[13]||'',u:r[14]||'',ug:r[15]||0});
const FOODS=FOODS_RAW.map(mkFood);
const DEFAULT_PANTRY=['chk','bee','ham','tun','egg','grk','yog','lab','mlk','lbn','ric','oat','brd','ptw','pot','len','chp','ful','tom','cuc','let','pep','car','bro','zuc','apl','ban','ora','dat','oil','alm','wal','avo'];
const EXCL=[['M','Meat and poultry'],['F','Fish and shrimp'],['D','Dairy'],['E','Eggs'],['G','Wheat and oats (gluten)'],['N','Nuts and peanuts'],['L','Legumes'],['S','Sesame'],['Y','Soy']];

 
const EX=[
['sq1','Chair squat','sq','b','Thighs and glutes','Sit on the edge of a chair, then stand without pushing with your hands. Keep knees in line with your toes.','',1],
['sq2','Bodyweight squat','sq','b','Thighs and glutes','Lower with your weight over mid-foot and a straight back until thighs are parallel to the floor, as far as you can.','k',1],
['sq3','Goblet squat with dumbbell or kettlebell','sq','d','Thighs and glutes','Hold the weight at your chest and lower slowly for three seconds, elbows between knees.','k',1],
['sq4','Leg press machine','sq','g','Thighs and glutes','Push through your heels and do not lock your knees at the top.','',1],
['sq5','Barbell squat','sq','g','Thighs and glutes','Set the bar on your upper back, brace your core and lower with control.','kb',2],
['hi1','Glute bridge','hi','b','Glutes and hamstrings','Lift your hips until your body is straight from shoulder to knee and squeeze for a second.','',1],
['hi2','Dumbbell Romanian deadlift','hi','d','Hamstrings and back','Push your hips back with the dumbbells close to your legs and your back straight.','b',1],
['hi3','Barbell Romanian deadlift','hi','g','Hamstrings and back','Move from the hips, not the back, and stop when your hamstrings feel tight.','b',2],
['hi4','Leg curl machine','hi','g','Hamstrings','Curl slowly and return over three seconds.','',1],
['hi5','Single-leg glute bridge','hi','b','Glutes and hamstrings','Keep your hips level throughout.','',2],
['lu1','Step-up','lu','b','Thighs and glutes','Place your whole foot on the step and rise without pushing off the back foot.','k',1],
['lu2','Reverse lunge','lu','b','Thighs and glutes','Step back and lower straight down, keeping the front knee steady.','k',1],
['lu3','Dumbbell reverse lunge','lu','d','Thighs and glutes','Same as the reverse lunge with a dumbbell in each hand.','k',2],
['lu4','Leg extension machine','lu','g','Quadriceps','Use a comfortable pain-free range and pause briefly at the top.','k',1],
['lu5','Banded side walk','lu','b','Side glutes','Use a light band around your legs or none. Take small side steps and keep your hips steady.','',1],
['ph1','Wall push-up','ph','b','Chest and triceps','Keep your body in a straight line, move toward the wall and push.','',1],
['ph2','Knee push-up','ph','b','Chest and triceps','Keep elbows at 45 degrees from your body.','s',1],
['ph3','Push-up','ph','b','Chest and triceps','Brace your core and lower your chest close to the floor.','s',2],
['ph4','Dumbbell chest press','ph','d','Chest and triceps','On the floor or a bench, lower with control.','s',1],
['ph5','Chest press machine','ph','g','Chest and triceps','Handles at mid-chest height, shoulder blades back.','',1],
['ph6','Barbell bench press','ph','g','Chest and triceps','Shoulder blades squeezed and feet planted. Use a spotter for heavy weights.','s',2],
['pv1','Pike push-up','pv','b','Shoulders','Lift your hips and lower your head between your hands.','s',2],
['pv2','Dumbbell shoulder press','pv','d','Shoulders','Seated or standing, press up without arching your back.','s',1],
['pv3','Shoulder press machine','pv','g','Shoulders','Comfortable range, back against the pad.','s',1],
['pv4','Dumbbell lateral raise','pv','d','Side shoulders','Raise to shoulder level with a slight elbow bend.','',1],
['pv5','Unweighted shoulder press','pv','b','Shoulders and shoulder blades','Press your fists up slowly, then lower them to shoulder level without arching your back.','',1],
['lh1','Row with suspension straps or towel','lh','b','Back and biceps','Anchor straps or a strong towel in a closed door, lean back with a straight body and pull your chest toward your hands.','',1],
['lh2','Superman','lh','b','Lower back and glutes','Lying face down, lift your arms and legs slightly, hold two seconds, then lower slowly.','b',1],
['lh3','Dumbbell row','lh','d','Back and biceps','Support yourself with one hand and pull the elbow toward your waist.','',1],
['lh4','Seated cable row','lh','g','Back and biceps','Chest up, pull toward your navel.','',1],
['lv1','Lat pulldown','lv','g','Back and biceps','Pull to your upper chest with a slight lean back.','',1],
['lv2','Pull-up','lv','g','Back and biceps','Start with a resistance band for help if needed.','s',2],
['lv3','Dumbbell pullover','lv','d','Back and chest','On a bench, lower the dumbbell behind your head with slightly bent elbows, then bring it back over your chest.','s',1],
['lv4','Reverse tabletop','lv','b','Upper back and glutes','Hands behind you and feet on the floor, lift your hips until your torso is straight and hold. Count in seconds.','s',1],
['co1','Plank','co','b','Abs and core','Keep a straight line from head to heels and breathe steadily. Count in seconds.','s',1],
['co2','Dead bug','co','b','Deep abs','Keep your lower back on the floor and extend the opposite arm and leg.','',1],
['co3','Bird dog','co','b','Core and back','Extend the opposite arm and leg and hold for two seconds.','',1],
['co4','Side plank','co','b','Waist','Lift your hips and hold. Count in seconds for each side.','s',1],
['co5','Cable Pallof press','co','g','Core','Press the handle in front of you and resist the rotation.','',1],
['ar1','Alternating dumbbell curl','ar','d','Biceps','Keep your elbow still beside your body.','',1],
['ar2','Cable triceps pushdown','ar','g','Triceps','Keep elbows still and extend fully.','',1],
['ar3','Dips on a bench or stable chair','ar','b','Triceps','Hips close to the bench, short controlled dip, then push through your palms.','s',1],
['ar4','Overhead dumbbell triceps extension','ar','d','Triceps','Keep elbows close to your head.','s',1],
['ar5','Close-grip push-up','ar','b','Triceps and chest','Hands narrower than shoulders, elbows along your body.','s',2],
['ca1','Calf raise','ca','b','Calves','Stand tall, rise onto the balls of your feet, pause a second and lower slowly. Use a wall for support if needed.','',1],
['ca2','Dumbbell calf raise','ca','d','Calves','Hold a dumbbell in one hand and support yourself with the other.','',1]
].map(e=>({id:e[0],n:e[1],pt:e[2],eq:e[3],mu:e[4],how:e[5],av:e[6],lv:e[7]}));

 
const ACTS=[
['foot','Casual football',7,1],['footc','Competitive football',9.5,1],['padel','Padel (estimated from the closest sport)',6,1],['bask','Basketball',7.5,1],['vol2','Volleyball',4,0],['beach','Beach volleyball',8,1],['hand','Handball',8,1],['ten','Tennis',6.8,1],['squash','Squash',7.3,1],['bad','Casual badminton',5.5,0],['tt','Table tennis',4,0],
['swim','Leisure swimming',6,1],['swimf','Lap swimming, moderate',8,1],['swims','Lap swimming, slow',5.8,0],['swimx','Lap swimming, fast',9.8,1],['snork','Snorkeling',5,0],['wateraer','Water aerobics',5.5,0],['kayak','Kayaking',5,0],
['bikel','Easy cycling',4,0],['bike','Cycling',7,1],['bikes','Stationary bike',6.8,1],
['walks','Easy walk (about 4 km/h)',3,0],['walk','Moderate walk (4.5 to 5.5 km/h)',3.8,0],['brisk','Brisk walk (5.6 to 6.3 km/h)',4.8,0],['vbrisk','Very brisk walk (6.4 to 7 km/h)',5.5,0],['jogw','Jog-walk mix',6,1],['jog','Jogging',7.5,1],['run','Running (about 10 km/h)',9.3,1],['hike','Hiking',5.3,0],['stairs','Stair climbing',6.8,1],['nord','Nordic walking',4.3,0],['stairm','Stair machine',9.3,1],['rope','Jump rope',11,1],['ell','Elliptical',5,0],['row','Rowing machine',5,0],
['box','Bag boxing',5.8,0],['mart','Martial arts, beginner',5.3,0],['kick','Kickboxing',7.3,1],['horse','Horse riding',5.5,0],['climb','Climbing',5.8,0],['crick','Cricket',4.8,0],['golf','Golf',4.5,0],['skate','Roller skating',7,1],['bowl','Bowling',3.8,0],
['res','Resistance training',3.5,0],['resv','Hard resistance training',6,0],['circ','Circuit training',5,0],['hiit','High-intensity interval training',7,1],['cali','Calisthenics, moderate',3.8,0],['caliv','Calisthenics, hard',7.5,1],['aero','Aerobics',7.3,1],['dance','Dance workout',5,0],['pil','Pilates',2.8,0],['yoga','Yoga',2.3,0],['str','Stretching',2.3,0]
].map(a=>({id:a[0],n:a[1],met:a[2],v:a[3]}));

const GOALS={
 loss:{n:'Lose weight',d:'A moderate deficit that protects muscle',dir:-1,rates:[.35,.5,.75],pro:1.8,fat:.28,mix:'l'},
 gain:{n:'Gain weight',d:'A planned surplus for those with a low weight',dir:1,rates:[.25,.35,.5],pro:1.6,fat:.3,mix:'m'},
 muscle:{n:'Build muscle',d:'A small surplus with resistance training',dir:1,rates:[.1,.2,.3],pro:1.8,fat:.27,mix:'m'},
 recomp:{n:'Lose fat and build muscle',d:'Calories near your needs with high protein',dir:-1,rates:[.1,.15,.25],pro:2,fat:.28,mix:'r'},
 fit:{n:'Improve fitness',d:'Maintenance calories, enough carbs and cardio',dir:0,rates:[0,0,0],pro:1.4,fat:.27,mix:'f'},
 keep:{n:'Maintain weight and health',d:'Long-term balance',dir:0,rates:[0,0,0],pro:1.2,fat:.28,mix:'f'}
};
const LIFE=[[1.4,'Sitting most of the day','Desk work and little walking'],[1.5,'Sitting with some standing and light walking','Like a teacher moving around class'],[1.6,'Frequent standing and walking','Moving most of the working day'],[1.8,'Physical work','Lifting and activity most of the day']];
const MEALSETS={
 3:[['Breakfast','b',.3],['Lunch','m',.4],['Dinner','m',.3]],
 4:[['Breakfast','b',.25],['Lunch','m',.35],['Snack','s',.13],['Dinner','m',.27]],
 5:[['Breakfast','b',.24],['Morning snack','s',.1],['Lunch','m',.32],['Evening snack','s',.1],['Dinner','m',.24]],
 r3:[['Iftar','m',.42],['Snack after Taraweeh','s',.18],['Suhoor','b',.4]]
};
const REFS=[
['Daily energy needs','The 2023 equations estimate needs from age, sex, height, weight and activity level. We take the midpoint with Mifflin–St Jeor, and taking the midpoint is a design choice of this platform.','National Academies – Dietary Reference Intakes for Energy 2023','https://www.nationalacademies.org/read/26818/chapter/7'],
['Split of carbs, protein and fat','For adults: 45 to 65% carbs, 10 to 35% protein, 20 to 35% fat, and at least 130 g carbs.','National Academies','https://www.nationalacademies.org/news/report-offers-new-eating-and-physical-activity-targets-to-reduce-chronic-disease-risk'],
['Calcium','1000 mg, and 1200 for women over 50 and everyone over 70.','NIH – Office of Dietary Supplements','https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/'],
['Iron','8 mg for men and women over 50, and 18 for women aged 19 to 50.','NIH – Office of Dietary Supplements','https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/'],
['Potassium','3400 mg for men and 2600 for women. Does not apply to kidney patients.','NIH – Office of Dietary Supplements','https://ods.od.nih.gov/factsheets/Potassium-HealthProfessional/'],
['Magnesium','Men 400 then 420 mg from age 31, women 310 then 320.','NIH – Office of Dietary Supplements','https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/'],
['Vitamin D','15 micrograms (600 IU), and 20 over age 70.','NIH – Office of Dietary Supplements','https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/'],
['Basal metabolic rate','The Mifflin–St Jeor equation. A 2005 systematic review found it the most accurate of the common equations, yet an individual can still differ by 10% or more.','Frankenfield et al. 2005','https://pure.psu.edu/en/publications/comparison-of-predictive-equations-for-resting-metabolic-rate-in-/'],
['Daily activity','A lifestyle factor within the FAO/WHO/UNU expert ranges. We then add your scheduled exercise separately so it is not counted twice.','FAO/WHO/UNU – Human energy requirements','https://www.fao.org/4/Y5686E/y5686e08.htm'],
['Exercise calories','MET values from the 2024 Compendium, counting net only (MET minus 1). Padel is not listed, so we used the closest racket sport (6). Sports you add yourself use the intensity you choose.','2024 Adult Compendium of Physical Activities','https://pacompendium.com/'],
['Protein','1.4 to 2.0 g/kg for active people, with no clear extra muscle gain above about 1.6 g/kg in an analysis of 49 studies.','Jäger 2017 (ISSN), Morton 2018','https://pmc.ncbi.nlm.nih.gov/articles/PMC5867436/'],
['Step goal','We start at 7000 steps a day, where most health benefits appear before the difference levels off. Change the goal to suit you.','Ding et al. 2025, Lancet Public Health','https://pubmed.ncbi.nlm.nih.gov/40713949/'],
['Exercise for men and women','On the same program, relative muscle growth was similar between sexes. So the main movements stay the same and only the focus changes: glutes and legs for women, upper body for men, and you can switch it.','Roberts et al. 2020','https://pubmed.ncbi.nlm.nih.gov/32218059/'],
['Rate of weight loss','About 0.7% of body weight a week preserved muscle better than 1.4% in athletes who lift.','Garthe et al. 2011','https://www.pubmed.gov/21558571/'],
['Exercise and muscle illustrations','Illustrations are from the RepDB library, used in the app under its free license.','Exercise data by RepDB (repdb.co)','https://repdb.co'],
['Rate of weight loss','The platform does not offer harsh diets, and its fastest plan is 0.75% of body weight a week. Gradual loss, about 0.5 to 1 kg a week, is more likely to last.','CDC – Steps for Losing Weight','https://www.cdc.gov/healthy-weight-growth/losing-weight'],
['Calorie limits for weight loss','2013 US guidelines: 1200 to 1500 kcal for women and 1500 to 1800 for men, or a 500 to 750 kcal daily deficit.','AHA/ACC/TOS 2013','https://pmc.ncbi.nlm.nih.gov/articles/PMC5819889/table/T4'],
['Rate of weight gain','A 10 to 20% surplus with 0.25 to 0.5% gain a week, and less for advanced lifters.','Iraki et al. 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6680710'],
['Fat, sugar, fiber and vegetables','Fat up to 30% of energy, free sugar under 10%, salt under 5 g, fiber 25 g or more, and 400 g or more of fruit and vegetables.','World Health Organization – Healthy diet','https://www.who.int/news-room/fact-sheets/detail/healthy-diet'],
['Amount of activity','150 to 300 moderate minutes a week or 75 to 150 vigorous, plus muscle strengthening on two or more days.','World Health Organization 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/table/T4'],
['Sleep','7 hours or more for adults, and 7 to 8 for older adults.','AASM/SRS 2015, National Sleep Foundation 2015','https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/'],
['Caffeine','400 mg taken six hours before bed reduced sleep in a small controlled trial (12 people).','Drake et al. 2013','https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807'],
['Water','Adequate intake is 2.5 liters a day for men and 2 for women from all sources, about 80% of it from drinks.','EFSA 2010','https://www.gssiweb.org/sports-science-exchange/article/hydration-for-health-and-wellness'],
['Body fat from measurements','The US Navy equation (Hodgdon–Beckett), with a standard error of about 3.5 percentage points.','DTIC ADA370158','https://apps.dtic.mil/sti/pdfs/ADA370158.pdf']
];

 
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), sum=a=>a.reduce((x,y)=>x+y,0), avg=a=>a.length?sum(a)/a.length:null;
const r5=x=>Math.round(x/5)*5, r10=x=>Math.round(x/10)*10;
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const toD=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
const addD=(s,n)=>{const d=toD(s);d.setDate(d.getDate()+n);return iso(d)};
const diffD=(a,b)=>Math.round((toD(b)-toD(a))/864e5);
const hm=t=>{const[a,b]=t.split(':').map(Number);return a*60+b};
const mh=m=>{m=((Math.round(m)%1440)+1440)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
const span=(a,b)=>{let x=hm(b)-hm(a);return x<=0?x+1440:x};
const metKcal=(met,kg,min,net=true)=>(met-(net?1:0))*3.5*kg/200*min;

function bodyFat(p){
  const m=p.meas||{},h=p.h;
  if(p.bf>0)return p.bf;
  if(!m.waist||!m.neck)return null;
  let v;
  if(p.sex==='m'){if(m.waist-m.neck<=5)return null;v=495/(1.0324-.19077*Math.log10(m.waist-m.neck)+.15456*Math.log10(h))-450}
  else{if(!m.hip)return null;v=495/(1.29579-.35004*Math.log10(m.waist+m.hip-m.neck)+.221*Math.log10(h))-450}
  return v>3&&v<65?v:null;
}
const bmi=(w,h)=>w/((h/100)**2);
function bmr(p,w){
  if(p.bmrEq==='katch'){const f=bodyFat(p);if(f)return 370+21.6*w*(1-f/100)}
  return 10*w+6.25*p.h-5*p.age+(p.sex==='m'?5:-161);
}
 
 
const canTurbo=()=>false;
const noDeficit=p=>['preg','ed'].some(x=>(p.flags||[]).includes(x));

function cardioMin(min,v){return v?min*2:min}

 
function buildWeek(p){
  const g=GOALS[p.goal],days=[...(p.days||[])].sort((a,b)=>((a+1)%7)-((b+1)%7)),n=days.length,wk=Array.from({length:7},()=>null);
  let seq;
  const cv=p.level>=2&&!(p.flags||[]).some(f=>['heart','bp','preg'].includes(f))?'int':'car';
  if(g.mix==='m')seq={1:['F'],2:['F','F'],3:['F','F','F'],4:['U','L','U','L'],5:['U','L','car','U','L'],6:['P','Q','L','car','U','L']}[n];
  else if(g.mix==='f')seq={1:['F'],2:['F','F'],3:['F','car','F'],4:['F','car','F',cv],5:['F','car','F',cv,'car'],6:['F','car',cv,'F','car','car']}[n];
  else if(g.mix==='r')seq={1:['F'],2:['F','F'],3:['F','F','F'],4:['U','L','car','F'],5:['U','L','car','U','L'],6:['U','L','car','U','L','car']}[n];
  else seq={1:['F'],2:['F','F'],3:['F','car','F'],4:['F','car','F','car'],5:['F','car','F','car','F'],6:['F','car','F',cv,'F','car']}[n];
  if(focOf(p)==='low'&&n>3&&(g.mix==='m'||g.mix==='r'))seq={m:{4:['L','U','L','F'],5:['L','U','car','L','F'],6:['L','U','car','L','U','L']},r:{4:['L','U','car','F'],5:['L','U','car','L','F'],6:['L','U','car','L','U','car']}}[g.mix][n];
  (seq||[]).forEach((t,i)=>wk[days[i]]=t);
 
  let aer=0;wk.forEach(t=>{if(t==='car')aer+=p.mins;if(t==='int')aer+=40});
  const sp=Array.from({length:7},(_,d)=>(p.sports||[]).filter(s=>s.day===d));sp.flat().forEach(s=>aer+=s.v?s.min*2:s.min);
  const rest=7-n,walk=rest?clamp(r5(Math.max(0,150-aer)/rest),10,40):0;
  const extra=p.walk||0;
  return wk.map((t,d)=>{const q={sp:sp[d],sm:sum(sp[d].map(s=>s.min)),sn:sp[d].map(s=>s.n).join(' and ')};return t?{t,min:t==='int'?30:p.mins,walk:extra,...q}:{t:'walk',min:(q.sm?0:walk)+extra,walk:0,...q}});
}
const WT={F:'Full-body resistance',U:'Upper body',L:'Lower body and core',P:'Push: chest and shoulders',Q:'Pull: back and biceps',car:'Moderate cardio',int:'Interval cardio',walk:'Active rest day: walk',lite:'Short 15-minute workout'};
const PATS={F:['sq','ph','lh','hi','pv','co'],U:['ph','lh','pv','lv','ar','ar'],L:['sq','hi','lu','ca','co'],P:['ph','pv','ph','pv','ar'],Q:['lh','lv','lh','ar','co'],lite:['sq','ph','lh','co']};
 
const focOf=p=>p.foc||(p.sex==='f'?'low':'up'),FOCN={low:'Glutes and legs',up:'Chest, back and arms',bal:'Whole body equally'};
const patsOf=(p,t)=>{const f=focOf(p),lg=p.mins>=45;if(f==='low'){if(t==='F')return['hi','sq','lh','ph','lu','co',...(lg?['pv']:[])];if(t==='U')return['lh','ph','lv','pv','ar','co'];if(t==='L')return['hi','sq','lu','hi','ca','co'];if(t==='lite')return['hi','sq','lh','co']}if(f==='up'&&t==='F'&&lg)return[...PATS.F,'ar'];return PATS[t]};
const sessMet=t=>({car:4.8,int:7,walk:3.8}[t]||3.5);
const isStr=t=>!!PATS[t];

function exPool(p,pt){
  const eq={home:['b'],db:['b','d'],gym:['b','d','g']}[p.place];
  let a=EX.filter(e=>e.pt===pt&&eq.includes(e.eq)&&e.lv<=p.level&&![...e.av].some(x=>(p.inj||[]).includes(x)));
  const rank={home:'b',db:'d',gym:'g'}[p.place];
  return a.sort((x,y)=>(y.eq===rank)-(x.eq===rank)||y.lv-x.lv);
}
function session(p,type,date,swaps={}){
  if(!isStr(type))return[];
  const wkNo=Math.floor(Math.max(0,diffD(p.start,date))/7),deload=wkNo%4===3&&type!=='lite';
  let sets=p.level===1?2:p.level===2?3:4;
  if(type==='F'&&sets===4)sets=3;
  if(p.mins<=30)sets=Math.min(sets,2);
  if(deload)sets=Math.max(1,sets-1);
  if(type==='lite')sets=2;
  const reps={m:[8,12],r:[8,12],l:[10,15],f:[10,15]}[GOALS[p.goal].mix],used={},done=new Set();
  return patsOf(p,type).map((pt,i)=>{
    const pool=exPool(p,pt).filter(e=>!done.has(e.id));if(!pool.length)return null;
    const k=used[pt]||0;used[pt]=k+1;
    const sw=swaps[type+i]||0,seed=type==='F'?toD(date).getDay()%2:0,e=pool[(sw+(isStr(type)&&pool.length>2?seed:0))%pool.length];
    done.add(e.id);const hold=/in seconds/i.test(e.how);
    return{key:type+i,ex:e,sets,reps:hold?'20 to 40 s':`${reps[0]} to ${reps[1]}`,hold,rest:['sq','hi','ph','lh'].includes(pt)&&reps[0]===8?120:75,deload};
  }).filter(Boolean);
}
const hrMax=a=>208-.7*a;
function zones(p){const m=hrMax(p.age);return p.rhr?{mod:[p.rhr+.4*(m-p.rhr),p.rhr+.59*(m-p.rhr)],vig:[p.rhr+.6*(m-p.rhr),p.rhr+.85*(m-p.rhr)]}:{mod:[.64*m,.76*m],vig:[.77*m,.93*m]}}

 
const EERC={m:[[753.07,10.83,6.5,14.1],[581.47,10.83,8.3,14.94],[1004.82,10.83,6.52,15.91],[-517.88,10.83,15.61,19.11]],f:[[584.9,7.01,5.72,11.71],[575.77,7.01,6.6,12.14],[710.25,7.01,6.54,12.34],[511.83,7.01,9.07,12.56]]};
const palCat=x=>x<1.53?0:x<1.68?1:x<1.85?2:3,PALN=['Inactive','Low active','Active','Very active'];
const eer=(p,w,pal)=>{const[a,b,c,d]=EERC[p.sex][palCat(pal)];return a-b*p.age+c*p.h+d*w};
 
function micros(p){const m=p.sex==='m',a=p.age,k=(p.flags||[]).includes('kidney');return[
 ['Calcium',a>70||(!m&&a>50)?1200:1000,'mg','Yogurt, milk and canned sardines with bones'],['Iron',!m&&a<=50?18:8,'mg','Red meat, lentils and spinach with vitamin C'],['Vitamin D',a>70?20:15,'mcg','Salmon, eggs and fortified milk. You may need a test'],
 k?['Potassium',null,'','Your doctor sets your amount']:['Potassium',m?3400:2600,'mg','Potatoes, bananas, legumes and yogurt'],k?['Magnesium',null,'','Your doctor sets your amount']:['Magnesium',m?(a<=30?400:420):(a<=30?310:320),'mg','Nuts, legumes and whole grains']]}

 
function targets(p,wNow,opt={}){
  const g=GOALS[p.goal],w=wNow||p.w0,wk=buildWeek(p),B=bmr(p,w);
  const exK=sum(wk.map(s=>metKcal(sessMet(s.t),w,s.min)+(s.walk?metKcal(3.8,w,s.walk):0)+sum(s.sp.map(x=>metKcal(x.met,w,x.min)))))/7;
  const mif=B*p.life+exK,pal=mif/B,ee=eer(p,w,pal);
  let tdee=p.need==='mif'?mif:p.need==='eer'?ee:(mif+ee)/2;const pred=tdee;
  if(p.adaptive&&opt.obs)tdee=clamp((tdee+opt.obs)/2,pred*.85,pred*1.15);
  let dir=g.dir,notes=[];
  if(dir<0&&noDeficit(p)){dir=0;notes.push('We paused the calorie deficit because of the health condition you chose. See your doctor or dietitian.')}
  if(dir<0&&p.goal==='loss'&&bmi(w,p.h)<18.5){dir=0;notes.push('Your weight is below the healthy range, so we do not calculate a calorie deficit.')}
  if(opt.atGoal)dir=0;
  if(p.breakUntil&&opt.date&&opt.date<=p.breakUntil){dir=0;notes.push('You are on a maintenance break until '+p.breakUntil+'.')}
  const tb=dir<0&&p.pace===3&&canTurbo(p,w)&&(!p.turboUntil||!opt.date||opt.date<=p.turboUntil);
  let rate=dir?g.rates[p.pace===3&&!tb?1:p.pace??1]??g.rates[1]:0;
  if(tb)notes.push('You are in intensive mode'+(p.turboUntil?' until '+p.turboUntil:'')+', then the plan returns to the balanced pace.');
  if(p.age>=65&&dir<0)rate=Math.min(rate,.5);
  let want=dir*rate/100*w*7700/7+(dir?(p.adj||0):0),k=tdee+want;
  if(tb)k=Math.max(k,tdee-1000);
  const floor=tb?(p.sex==='m'?1500:1200):Math.max(p.sex==='m'?1500:1200,B*.95,tdee*.75),cap=tdee*1.2;
  if(dir<0&&k<floor){k=floor;notes.push('We raised calories to the platform minimum, so the actual pace will be slower than the one you chose.')}
  if(dir>0&&k>cap)k=cap;
  k=r10(k);
  const real=dir?(k-tdee)*7/7700:0;
 
  const w25=25*(p.h/100)**2,ref=bmi(w,p.h)>30?w25+.25*(w-w25):w;
  let gp=tb?2:g.pro;if(p.age>=65)gp=Math.max(gp,1.2);
  const kid=(p.flags||[]).includes('kidney');
  if(kid){gp=.8;notes.push('Protein is kept at 0.8 g/kg until your doctor sets the right amount.')}
  let P=Math.min(gp*ref,kid?1e9:k*.35/4),F=Math.max(g.fat*k/9,.6*ref);
  F=Math.min(F,k*.35/9);
  let C=(k-P*4-F*9)/4;
  if(C<130){F=Math.max(k*.2/9,Math.min(F,(k-P*4-520)/9));C=(k-P*4-F*9)/4;if(C<130&&!kid){P=Math.max(.8*ref,(k-F*9-520)/4);C=(k-P*4-F*9)/4}}
  P=Math.round(P);F=Math.round(F);C=Math.max(0,Math.round(C));
  const day=opt.date?wk[toD(opt.date).getDay()]:null;
  let water=(p.sex==='m'?2000:1600)+(day&&day.t!=='walk'?r10(day.min/60*500):0)+(p.hot?400:0);
  return{k,p:P,c:C,f:F,fib:Math.max(25,Math.round(k/1000*14)),sug:Math.round(k*.1/4),sat:Math.round(k*.1/9),water:Math.round(water/50)*50,bmr:Math.round(B),mif:Math.round(mif),eer:Math.round(ee),pal,tdee:Math.round(tdee),pred:Math.round(pred),exK:Math.round(exK),wkKg:real,ref,gp,notes,dir,tb,floor:Math.round(floor)};
}
 
function trajectory(p){
  const out=[{d:p.start,w:p.w0}],tg=p.target,g=GOALS[p.goal];
  if(!g.dir||!tg||noDeficit(p))return out;
  let w=p.w0,d=p.start;
  const q={...p,adaptive:false};
  for(let i=0;i<156;i++){
    const t=targets(q,w,{date:d});
    if(Math.sign(tg-w)!==g.dir||(t.dir&&Math.abs(t.wkKg)<.02))break;
    let nw=w+t.wkKg;if(g.dir<0?nw<=tg:nw>=tg){const fr=t.wkKg?(tg-w)/t.wkKg:1;out.push({d:addD(d,Math.max(1,Math.round(fr*7))),w:tg});return out}
    w=nw;d=addD(d,7);out.push({d,w});
  }
  return out;
}
function plannedAt(traj,date){
  if(traj.length<2)return traj[0].w;
  if(date<=traj[0].d)return traj[0].w;
  for(let i=1;i<traj.length;i++)if(date<=traj[i].d){const a=traj[i-1],b=traj[i];return a.w+(b.w-a.w)*diffD(a.d,date)/Math.max(1,diffD(a.d,b.d))}
  return traj[traj.length-1].w;
}
 
function trend(ws){return ws.map((o,i)=>{
  const win=ws.slice(0,i+1).filter(x=>diffD(x.d,o.d)<14);
  if(win.length<4)return{d:o.d,w:avg(win.map(x=>x.w)),raw:o.w};
  const b=slope(win),mx=avg(win.map(x=>diffD(win[0].d,x.d)));
  return{d:o.d,w:avg(win.map(x=>x.w))+b*(diffD(win[0].d,o.d)-mx),raw:o.w}})}
function slope(ws){const n=ws.length;if(n<2)return 0;const x=ws.map(o=>diffD(ws[0].d,o.d)),y=ws.map(o=>o.w),mx=avg(x),my=avg(y),q=sum(x.map(v=>(v-mx)**2));return q?sum(x.map((v,i)=>(v-mx)*(y[i]-my)))/q:0}

 
const foodOk=(f,p)=>!(p.excl||[]).some(x=>f.fl.includes(x));
function rng(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,h|1);h^=h+Math.imul(h^h>>>7,h|61);return((h^h>>>14)>>>0)/4294967296}}
function mealSlots(p){return (p.ramadan?MEALSETS.r3:MEALSETS[p.mealsN||4]).map((m,i)=>({i,n:m[0],k:m[1],sh:m[2]}))}
function buildDay(p,T,foods,seed,picks={}){
  const R=rng(seed),by=foods.filter(f=>p.pantry.includes(f.id)&&foodOk(f,p)&&f.m),used=new Set(),slots=mealSlots(p),miss=new Set();
  const get=(gs,k,key,role)=>{
    let a=by.filter(f=>gs.includes(f.g)&&(f.m.includes(k)));
    if(!a.length){miss.add(role);return null}
    if(picks[key]){const f=a.find(x=>x.id===picks[key]);if(f){used.add(f.id);return f}}
    const fr=a.filter(f=>!used.has(f.id));a=fr.length?fr:a;
    const f=a[Math.floor(R()*a.length)];used.add(f.id);return f;
  };
  const meals=slots.map(s=>{
    const it=[],add=(gs,role)=>{const key=s.i+role,f=get(gs,s.k,key,role);if(f)it.push({key,role,f,g:f.por})};
    if(s.k==='b'){
      const prot=by.filter(f=>f.m.includes('b')&&(f.g==='pr'||['cot','grk','hal','fet','lab'].includes(f.id)||f.id==='ful'));
      const key=s.i+'Protein source';let f=prot.find(x=>x.id===picks[key])||prot[Math.floor(R()*prot.length)];
      if(f){used.add(f.id);it.push({key,role:'Protein source',f,g:f.por})}else miss.add('Protein source');
      add(['st'],'Starch');add(['vg','fr'],'Vegetable or fruit');
      if(s.sh>=.3)add(['da'],'Dairy source');
      add(['ft'],'Fat source');
    }else if(s.k==='m'){
      const strong=by.some(f=>f.g==='pr'&&f.m.includes('m'));
      add(strong?['pr']:['lg'],'Protein source');
      add(strong&&R()<.25&&!picks[s.i+'Starch']?['st','lg']:['st','lg'].slice(0,picks[s.i+'Starch']?2:1),'Starch');
      add(['vg'],'Vegetable');add(['vg'],'Second vegetable');add(['ft'],'Fat source');
      if(p.ramadan&&s.i===0){const d=by.find(f=>f.id==='dat');if(d&&!it.some(x=>x.f===d))it.push({key:s.i+'Dates',role:'Dates',f:d,g:24,fix:1})}
    }else{add(['fr'],'Fruit piece');
      if(by.some(f=>f.g==='da'&&f.m.includes('s')))add(['da'],'Dairy source');
      add(['ft'],'Nuts');}
    const seen=new Set();
    return{...s,items:it.filter(x=>!seen.has(x.f.id)&&seen.add(x.f.id))};
  });
  optimize(meals,T);
  return{meals,miss:[...miss]};
}
const mac=(f,g)=>({k:f.k*g/100,p:f.p*g/100,c:f.c*g/100,t:f.t*g/100,b:f.b*g/100});
const addM=a=>a.reduce((s,m)=>({k:s.k+m.k,p:s.p+m.p,c:s.c+m.c,t:s.t+m.t,b:s.b+m.b}),{k:0,p:0,c:0,t:0,b:0});
function optimize(meals,T){
  const all=meals.flatMap((m,mi)=>m.items.map(x=>({x,mi})));
 
  const lo=f=>f.g==='pr'&&f.st===10?Math.min(f.mn,40):f.mn,hi=f=>f.mx*(f.g==='st'?1.5:f.g==='fr'||f.g==='ft'?1.35:1);
  const cost=()=>{
    const ms=meals.map(m=>addM(m.items.map(x=>mac(x.f,x.g)))),d=addM(ms);
    let c=40*((d.k-T.k)/T.k)**2*60+30*((d.p-T.p)/T.p)**2*12+12*((d.c-T.c)/Math.max(60,T.c))**2*6+14*((d.t-T.f)/T.f)**2*6;
    ms.forEach((m,i)=>c+=3*((m.k-T.k*meals[i].sh)/(T.k*meals[i].sh))**2*3);
    const vf=sum(all.filter(a=>'vg fr'.includes(a.x.f.g)).map(a=>a.x.g));if(vf<400)c+=8*((400-vf)/400)**2*4;
    if(d.b<T.fib)c+=3*((T.fib-d.b)/T.fib)**2;
    for(const a of all)c+=.10*Math.log(a.x.g/a.x.f.por)**2;
    return c};
  let best=cost();
  for(let it=0;it<400;it++){
    let bi=null,bg=0,bc=best-1e-6;
    for(const a of all){if(a.x.fix)continue;const f=a.x.f,o=a.x.g;
      for(const k of[-4,-1,1,4]){const g=o+k*f.st;if(g<lo(f)||g>hi(f))continue;a.x.g=g;const c=cost();if(c<bc){bc=c;bi=a;bg=g}}a.x.g=o}
    if(!bi)break;bi.x.g=bg;best=bc;
  }
}
 
function servings(items){
  const s={st:0,pr:0,vg:0,fr:0,da:0,ft:0};
  for(const{f,g}of items){const m=mac(f,g);
    if(f.g==='st')s.st+=m.c/15;else if(f.g==='lg'){s.st+=m.c/15;s.pr+=m.p/7}
    else if(f.g==='pr')s.pr+=m.p/7;else if(f.g==='vg')s.vg+=g/100;else if(f.g==='fr')s.fr+=m.c/15;
    else if(f.g==='da')s.da+=m.p/8;else if(f.g==='ft')s.ft+=m.t/5}
  return s}
const SERV=[['st','Starches','15 g carbs: half a small loaf or a third of a cup of rice'],['pr','Protein','7 g protein: one egg or 25 to 30 g meat or chicken'],['vg','Vegetables','100 g: one cup raw or half a cup cooked'],['fr','Fruit','15 g carbs: one medium fruit or 3 dates'],['da','Dairy','8 g protein: one cup of milk or yogurt'],['ft','Fat','5 g fat: one teaspoon of oil or 10 g nuts']];

 
function sleepPlan(p,date){
  const we=(p.weekend||[5,6]).includes(toD(date).getDay()),wake=we&&p.wakeWe?p.wakeWe:p.wake;
  const next=addD(date,1),weN=(p.weekend||[5,6]).includes(toD(next).getDay()),wakeN=weN&&p.wakeWe?p.wakeWe:p.wake;
  const need=p.sleepH*60,bed=mh(hm(wakeN)-need-15);
  return{wake,wakeN,bed,need,caf:mh(hm(bed)-(p.cafH||6)*60),screen:mh(hm(bed)-60),meal:mh(hm(bed)-180)};
}
 
function mealTimes(p,date){
  const s=sleepPlan(p,date),sl=mealSlots(p);
  if(p.times&&p.times.length===sl.length)return p.times;
  if(p.ramadan)return['17:45','21:00','04:00'];
  const a=hm(s.wake)+45;let b=hm(s.bed);if(b<a)b+=1440;b-=180;
  const fr={3:[0,.55,1],4:[0,.55,.78,1],5:[0,.28,.55,.78,1]}[sl.length];
  return sl.map((m,i)=>mh(r5(a+(b-a)*fr[i])));
}
 
function dayScore(day,T,sess,p){
  const e=eaten(day),parts=[];
  const ok=(n,w,v,txt)=>parts.push({n,w,v:clamp(v,0,1),txt});
  const dev=e.k?Math.abs(e.k-T.k)/T.k:1;
  ok('Calories',30,e.k?(dev<=.1?1:1-(dev-.1)/.25):0,'Within ±10% of your goal');
  ok('Protein',15,e.p/(T.p*.9),'90% of the goal or more');
  const am=sum((day.act||[]).map(a=>a.min));
  if(sess.t==='walk')ok('Activity',15,Math.max(day.wo?.done?1:0,am/Math.max(10,sess.min+(sess.sm||0))),sess.sm?'Your scheduled sport':'The walk scheduled for your rest day');
  else ok('Exercise',25,day.wo?.done?1:Math.min(.6,am/sess.min*.6),'Completing today’s workout');
  const s=day.sl&&day.sl.bed&&day.sl.wake?span(day.sl.bed,day.sl.wake):0;
  ok('Sleep',20,s?(s>=p.sleepH*60-30?1:1-(p.sleepH*60-30-s)/150):0,'Your target or up to half an hour less');
  ok('Water',10,(day.water||0)/T.water,'The full drinks amount');
  return{v:Math.round(sum(parts.map(x=>x.w*x.v))/sum(parts.map(x=>x.w))*100),parts};
}
const eaten=day=>addM((day.food||[]).map(x=>({k:+x.k,p:+x.p,c:+x.c,t:+x.t,b:+x.b||0})));
const hasData=d=>!!d&&((d.food||[]).length>0||d.w>0||!!d.wo?.done||(d.act||[]).length>0||!!(d.sl&&d.sl.bed)||d.water>0||d.st>0);

 
function observed(days,today){
  const f=[],w=[];for(let i=21;i>=1;i--){const d=addD(today,-i),x=days[d];if(!x)continue;const e=eaten(x);if(e.k>700)f.push(e.k);if(x.w)w.push({d,w:x.w})}
  if(f.length<14||w.length<6||diffD(w[0].d,w[w.length-1].d)<13)return{ok:false,food:f.length,w:w.length};
  return{ok:true,v:Math.round(avg(f)-slope(w)*7700),food:f.length,w:w.length};
}
 
function diagnose(p,days,today,T,traj){
  const ws=[];Object.keys(days).sort().forEach(d=>{if(days[d].w&&d>=p.start&&d<=today)ws.push({d,w:days[d].w})});
  const tr=trend(ws),now=tr.length?tr[tr.length-1].w:p.w0,age=diffD(p.start,today);
  const A={kc:[],pr:[],sl:[],wo:0,wp:0,logged:0,n:0},wk=buildWeek(p);
  for(let i=1;i<=14;i++){const d=addD(today,-i);if(d<p.start)break;A.n++;const x=days[d]||{},e=eaten(x);if(e.k>300){A.kc.push(e.k);A.pr.push(e.p);A.logged++}
    if(x.sl?.bed&&x.sl?.wake)A.sl.push(span(x.sl.bed,x.sl.wake)/60);
    if(wk[toD(d).getDay()].t!=='walk'){A.wp++;if(x.wo?.done)A.wo++}}
  const ad={kcal:avg(A.kc),pro:avg(A.pr),sleep:avg(A.sl),wo:A.wp?A.wo/A.wp:null,woN:A.wo,wpN:A.wp,logged:A.logged,n:A.n};
  const plan=plannedAt(traj,today),gap=now-plan,tol=Math.max(.5,p.w0*.007),dir=GOALS[p.goal].dir;
  let st='new';
  if(age>=10&&ws.length>=4){
    if(!dir)st=p.target&&p.goal==='keep'||!dir?(Math.abs(now-p.w0)<=Math.max(1,p.w0*.02)?'ok':'drift'):'ok';
    else{const behind=gap*-dir;st=behind>tol?'late':behind<-tol*1.5?'fast':'ok'}
  }
  if(dir&&p.target&&ws.length&&(dir<0?now<=p.target+.1:now>=p.target-.1))st='done';
  const why=[];
  if(ad.n>=5){
    if(ad.logged<ad.n*.6)why.push(['log',`You logged food on ${ad.logged} of ${ad.n} days, so the picture is incomplete.`]);
    if(ad.kcal&&dir<=0&&ad.kcal>T.k*1.07)why.push(['over',`Your average calories are ${Math.round(ad.kcal)} , above your goal by about ${Math.round(ad.kcal-T.k)}.`]);
    if(ad.kcal&&dir>0&&ad.kcal<T.k*.93)why.push(['under',`Your average calories are ${Math.round(ad.kcal)} , below your goal by about ${Math.round(T.k-ad.kcal)}.`]);
    if(ad.kcal&&dir<0&&ad.kcal<T.floor*.9)why.push(['low',`Your average calories are ${Math.round(ad.kcal)} and under your calculated safe limit (${T.floor}).`]);
    if(ad.pro&&ad.pro<T.p*.85)why.push(['pro',`Average protein is ${Math.round(ad.pro)} g of ${T.p} g.`]);
    if(ad.wo!=null&&ad.wo<.7)why.push(['wo',`You completed ${A.wo} of ${A.wp} scheduled workouts.`]);
    if(ad.sleep&&ad.sleep<p.sleepH-.75)why.push(['sl',`Average sleep is ${ad.sleep.toFixed(1)} hours of ${p.sleepH}.`]);
  }
 
  const alt=[],wkL=age/7;
  const walkK=m=>Math.round(metKcal(3.8,now,m));
  if(st==='late'){
    const ext={...p,start:today,w0:+now.toFixed(1)},te=trajectory(ext);
    alt.push({id:'extend',t:'Extend the timeline and keep calories the same',d:`We restart the path from your current weight of ${now.toFixed(1)} kg, expected to finish ${te.length>1?te[te.length-1].d:'—'}.`,patch:{start:today,w0:+now.toFixed(1)},best:ad.wo!=null&&ad.wo<.7||ad.logged<ad.n*.6});
    if(dir<0&&T.k-150>=T.floor&&!why.some(x=>x[0]==='over'||x[0]==='log'||x[0]==='low'))alt.push({id:'cut',t:'Cut 150 kcal a day',d:`Your goal becomes about ${T.k-150} kcal, still above your safe limit (${T.floor}).`,patch:{adj:(p.adj||0)-150,start:today,w0:+now.toFixed(1)}});
    if(dir>0)alt.push({id:'add',t:'Add 200 kcal a day',d:'For example 30 g nuts or a cup of milk with a banana.',patch:{adj:(p.adj||0)+200,start:today,w0:+now.toFixed(1)},best:!why.length});
    if(dir<0&&(p.walk||0)<40)alt.push({id:'walk',t:'Add a 20-minute walk each day',d:`About ${walkK(20)} kcal a day without eating less.`,patch:{walk:(p.walk||0)+20,adj:(p.adj||0)-walkK(20),start:today,w0:+now.toFixed(1)},best:why.some(x=>x[0]==='over')||!why.length});
    if((p.pace??1)>0&&dir<0)alt.push({id:'slow',t:'Switch to a gentler pace',d:'Slightly higher calories and easier to stick to.',patch:{pace:p.pace-1,start:today,w0:+now.toFixed(1)}});
    if(dir<0&&wkL>=8)alt.push({id:'break',t:'Take a week at maintenance calories',d:`${T.tdee} kcal for seven days, then the plan resumes automatically.`,patch:{breakUntil:addD(today,7)}});
  }
  if(st==='fast'){
    if(dir<0)alt.push({id:'up',t:'Add 150 kcal a day',d:'You are losing faster than planned, which can cost muscle.',patch:{adj:(p.adj||0)+150,start:today,w0:+now.toFixed(1)},best:true});
    else alt.push({id:'dn',t:'Cut 150 kcal a day',d:'You are gaining faster than planned, and more of it may be fat.',patch:{adj:(p.adj||0)-150,start:today,w0:+now.toFixed(1)},best:true});
    alt.push({id:'extend',t:'Keep going and reset the path from today',d:'Good if you feel well and your workouts are going well.',patch:{start:today,w0:+now.toFixed(1)}});
  }
  if(ad.wo!=null&&ad.wo<.7&&ad.n>=7){
    if(!(p.liteUntil>=today))alt.push({id:'lite',t:'A week of short workouts (15 minutes)',d:'Four basic moves on each training day until you regain consistency.',patch:{liteUntil:addD(today,7)},best:st!=='late'});
    if((p.days||[]).length>2)alt.push({id:'days',t:'Reduce training by one day',d:`${p.days.length-1} days you keep are better than ${p.days.length} you miss.`,patch:{days:p.days.slice(0,-1)}});
  }
  if(st==='done')alt.push({id:'keep',t:'Switch to the maintenance plan',d:'Maintenance calories while continuing resistance training.',patch:{goal:'keep',start:today,w0:+now.toFixed(1),adj:0,target:null},best:true});
  let bs=false;alt.forEach(a=>{if(a.best){if(bs)a.best=false;bs=true}});
  return{st,now,plan,gap,tol,ws,tr,ad,why,alt,age};
}


 
const QT=`Start with what you can and leave the rest for tomorrow.|A small step today beats a big plan postponed.|Your body remembers every time you chose yourself.|Consistency beats excitement.|Do not wait for the mood. Start and it will follow.|Ten minutes can change a whole day.|You are closer than you were yesterday.|Strength is built quietly, rep after rep.|Every cup of water is a gift to your body.|A quiet day is better than a lost day.|Your progress does not need an audience.|What you repeat becomes you.|Smile, you made it to the starting line.|Good sleep is training too.|Choose the road you can finish.|Do not compare your start to someone else’s finish.|Health is an investment that does not lose.|Do it for those you love, and you come first.|Stumbling is part of walking.|Today is a blank page. Write some movement on it.
Long roads are covered with ordinary steps.|Your heart deserves a walk.|Slow down, breathe, then carry on.|Your small habit is stronger than your big excuse.|Time will pass anyway, so put it on your side.|Be kind to yourself and serious about your appointment.|Results are guests that arrive after patience.|As long as you return, you have not stopped.|A balanced plate starts a balanced day.|Move your body and your mood will move.|No workout is too small.|Yesterday is a lesson, today is a chance.|Plant a habit and harvest wellbeing.|The best time after yesterday is now.|Do a little and do it well.|Rest is not laziness, it is part of the plan.|Trust the steps nobody sees.|Your body is your home, so be a good host.|Every climb begins with one stair.|Make movement an appointment, not a wish.
A little that lasts beats a lot that stops.|Do not look for perfect, look for steady.|Those who start late arrive too.|Drink, move, sleep, repeat.|What you began yesterday thanks you today.|Commitment today is comfort tomorrow.|Ease the rush and steady the step.|There is energy in you waiting for a signal.|Victory is coming back after a break.|Your morning shapes the rest of your day.|Each day you log, you know yourself better.|Do not punish yourself, guide yourself.|Wellness is collected in minutes.|Be your body’s friend, not its rival.|Choose today what tomorrow will be proud of.|Willpower is a muscle, and this is its workout.|The way is clear: a step, then a step.|When tired, ease off, but do not stop.|You are not starting from zero, but from experience.|Make the stairs your elevator.
Every meal is a new chance.|Success is habits that draw no attention.|Keep your goal near and your eyes far.|The strong know when to rest.|Open the window, take a breath and begin.|What is hard today will be your warm-up later.|You are building a calmer, stronger you.|Slow is fine when the direction is right.|Celebrate the small steps.|Put your shoes by the door and the rest is easy.|Consistency is a talent you can learn.|A dose of movement needs no prescription.|Take care of your day and you take care of your life.|Listen to your body, it tells the truth.|Quiet progress is real progress.|Start light and finish proud.|Every return is a worthy beginning.|Do not postpone yourself.|Water first, then everything else.|Today’s activity is tonight’s sleep.
Make a day you will enjoy remembering.|A good plan can survive a bad day.|Be patient with the seed.|Every minute of movement counts for you.|Your ability is bigger than your hesitation.|Move as if your body is thanking you.|Nobody regrets a lovely walk.|Drive begins with a small decision.|Swap the word later for the word now.|Peace of mind starts with enough sleep.|The right day is today.|Make vegetables a guest on every plate.|You own the decision and the result.|Energy comes to those who move.|Win the first hour of your day.|Your confident step is enough.|Passing tiredness leaves lasting strength.|Know your reason and you will find the time.|Keep the chain going one more day.|Keep on, the picture completes from afar.
Give yourself the advice you give others.|Your goal is waiting for you, not rushing you.|The finest habit is the one that stays.|Choose the right and easy over the hard and brief.|Every body has its rhythm, so follow yours.|Let numbers guide you, not judge you.|Change one thing and others will follow.|Movement is a language the heart understands.|Take a step forward, even slowly.|Be present in your workout, even a short one.|Your wellness is a journey, so enjoy the road.|What you missed yesterday does not bind today.|Beat your excuse by two minutes.|Intention starts it, habit finishes it.|Your strength is in your return.|This is your day, so give it a beautiful move.|Every rep is a signature in your name.|Find your balance, for balance is strength.|Go calmly and you will go far.|You deserve to feel good.`.split(/[|\n]/).map(x=>x.trim()).filter(Boolean);
const CHL=['Drink a cup of water before each meal','Walk 10 minutes after lunch','Sleep a quarter of an hour earlier','Add vegetables to two meals','Take the stairs once instead of the elevator','Stand up and stretch every hour','Eat slowly and without your phone','Walk during one phone call','Take 5 deep breaths before bed','Swap one sugary drink for water','Eat one whole fruit','Stretch for 5 minutes this evening','Log everything you eat today','Get 10 minutes of morning light','Stop screens half an hour before bed','Add a protein source to your breakfast','Park a little farther away','Stand on one leg for 20 seconds each side','Prepare a healthy snack for tomorrow','Walk with someone you love','Write one reason that keeps you going','Use less salt in one meal','Choose brown bread today','Open the window and breathe for a minute','Cut back on coffee after mid-afternoon','Try a new exercise from the library','Tidy your workout space','Add 5 minutes to your walk','Have a handful of unsalted nuts','Sleep and wake up on schedule','Raise your heels 15 times while standing','Sit with a straight back for 10 minutes','Eat fish or legumes today','Rest two minutes with no screen','Fill your water bottle in the morning','Weigh yourself calmly, it is a number, not a verdict','Thank your body for one thing'];
const dayNo=()=>diffD('2026-01-01',today()),qDay=()=>{const n=dayNo();return{q:QT[((n*47)%QT.length+QT.length)%QT.length],c:CHL[(n%CHL.length+CHL.length)%CHL.length]}};

const isF=()=>(S?.p?.sex||W?.sex)==='f',femT=t=>t,femH=h=>h;
 
const EN=true;
 
const NMX={"هريس": "Harees", "ضغط الصدر بالدمبل": "Dumbbell chest press", "سباحة أطوال بطيئة": "Lap swimming, slow", "عدس مطبوخ": "Cooked lentils", "تمارين مائية": "Water aerobics", "رقص لياقة": "Dance", "ركوب الخيل": "Horse riding", "عصير برتقال": "Orange juice", "كينوا مطبوخة": "Cooked quinoa", "بروتينات": "Protein foods", "كنعد مشوي": "Grilled kingfish", "فلافل مقلية": "Fried falafel", "حمص بالطحينة": "Hummus with tahini", "سلمون مشوي": "Grilled salmon", "خبز عربي أسمر": "Brown Arabic bread", "خيار": "Cucumber", "فول بالزيت": "Foul with oil", "دراجة ثابتة": "Stationary bike", "بلوفر بالدمبل": "Dumbbell pullover", "الظهر والصدر": "Back and chest", "مشي بالعصي": "Nordic walking", "رمان": "Pomegranate", "بيضة": "egg", "شوكولاتة داكنة 70 إلى 85%": "Dark chocolate 70 to 85%", "أيروبكس": "Aerobics", "ترايسبس خلف الرأس بالدمبل": "Overhead dumbbell triceps extension", "بازلاء مطبوخة": "Cooked peas", "الكتف ولوح الكتف": "Shoulders and shoulder blades", "نشويات وحبوب": "Starches and grains", "قرفصاء بوزن الجسم": "Bodyweight squat", "لحم غنم هبر مطبوخ": "Cooked lean lamb", "ضغط الكتف بالدمبل": "Dumbbell shoulder press", "الجزء السفلي والجذع": "Lower body and core", "تزلج بالعجلات": "Roller skating", "اندفاع خلفي بالدمبل": "Dumbbell reverse lunge", "خلف الفخذ والظهر": "Hamstrings and back", "كرة طائرة": "Volleyball", "كرواسون": "Croissant", "مشي في الطبيعة أو الجبال": "Hiking", "صدر دجاج مشوي بلا جلد": "Grilled skinless chicken breast", "كريكيت": "Cricket", "مشي سريع (5.6 إلى 6.3 كم/س)": "Brisk walk (5.6 to 6.3 km/h)", "مشي سريع": "Brisk walk", "فستق": "Pistachios", "توت أزرق": "Blueberries", "رقائق بطاطس": "Potato chips", "تنس": "Tennis", "البطن والجذع": "Abs and core", "دراجة هوائية هادئة": "Easy cycling", "رفعة رومانية بالبار": "Barbell Romanian deadlift", "الفخذ الأمامي": "Quadriceps", "ضغط الصدر بالجهاز": "Chest press machine", "بصل": "Onion", "دراجة هوائية": "Cycling", "جبن فيتا": "Feta cheese", "تدريب دائري": "Circuit training", "صعود الدرجة": "Step-up", "سكر": "Sugar", "حليب قليل الدسم": "Low-fat milk", "حليب كامل الدسم": "Whole milk", "تمر (بلا نوى)": "Dates (pitted)", "تمر": "Dates", "بياض بيض مطبوخ": "Cooked egg white", "هرولة": "Jogging", "فول مدمس (بلا زيت)": "Foul medames (no oil)", "فول مدمس": "Foul medames", "دهون صحية ومكسرات": "Healthy fats and nuts", "الظهر والبايسبس": "Back and biceps", "اندفاع خلفي": "Reverse lunge", "فطر": "Mushrooms", "بيض كامل مسلوق": "Boiled whole egg", "ساندويتش": "sandwich", "تجديف بالدمبل": "Dumbbell row", "بذور الشيا": "Chia seeds", "فنون قتالية للمبتدئ": "Martial arts, beginner", "تبادل بايسبس بالدمبل": "Alternating dumbbell curl", "أناناس": "Pineapple", "بادل (تقدير من أقرب رياضة)": "Padel (estimated from the closest sport)", "بادل": "Padel", "كمثرى": "Pear", "ألبان وأجبان": "Milk and cheese", "الفخذ والأرداف": "Thighs and glutes", "جوز (عين الجمل)": "Walnuts", "جوز": "Walnuts", "زيتون": "Olives", "كيوي": "Kiwi", "سوبرمان": "Superman", "مجبوس دجاج": "Chicken machboos", "تمارين الدمبل": "Dumbbell exercises", "خضراوات": "Vegetables", "إطالة": "Stretching", "ضغط بالوف بالكيبل": "Cable Pallof press", "بطيخ": "Watermelon", "مشي سريع جدا (6.4 إلى 7 كم/س)": "Very brisk walk (6.4 to 7 km/h)", "مشي سريع جدا": "Very brisk walk", "شوفان (جاف)": "Oats (dry)", "شوفان": "Oats", "أرز أبيض مطبوخ": "Cooked white rice", "لقيمات": "Luqaimat", "يوم راحة نشط: مشي": "Active rest day: walk", "كرك بالحليب والسكر": "Karak tea with milk and sugar", "غولف": "Golf", "بروتين مصل اللبن (مسحوق)": "Whey protein (powder)", "بروتين مصل اللبن": "Whey protein", "كرة قدم تنافسية": "Competitive football", "دراجة": "Bike", "زبدة فول سوداني": "Peanut butter", "سحب بأحبال التعليق أو منشفة": "Row with suspension straps or towel", "كرة طائرة شاطئية": "Beach volleyball", "ربيان مطبوخ": "Cooked shrimp", "بابايا": "Papaya", "كرة يد": "Handball", "عنب": "Grapes", "تمرة": "date", "رفع الكعبين": "Calf raise", "غطس على مقعد أو كرسي ثابت": "Dips on a bench or stable chair", "مشي معتدل (4.5 إلى 5.5 كم/س)": "Moderate walk (4.5 to 5.5 km/h)", "مشي معتدل": "Moderate walk", "كاجو": "Cashews", "ضغط ضيق": "Close-grip push-up", "تمارين سويدية شديدة": "Calisthenics, hard", "خبز أسمر شرائح": "Brown bread slices", "بيتزا جبن": "Cheese pizza", "مشي هادئ (نحو 4 كم/س)": "Easy walk (about 4 km/h)", "مشي هادئ": "Easy walk", "سباحة": "Swim", "مشروب غازي محلى": "Sugary soft drink", "تسلق": "Climbing", "عقلة": "Pull-up", "خبز عربي أبيض": "White Arabic bread", "جوافة": "Guava", "ترايسبس بالكيبل": "Cable triceps pushdown", "كبسة لحم": "Meat kabsa", "رقص رياضي": "Dance workout", "يوغا": "Yoga", "قرفصاء على كرسي": "Chair squat", "برغر لحم بالخبز": "Beef burger in a bun", "فلفل حلو": "Bell pepper", "معكرونة مطبوخة": "Cooked pasta", "بطة الساق": "Calves", "فواكه": "Fruit", "الجزء العلوي": "Upper body", "زبادي يوناني قليل الدسم": "Low-fat Greek yogurt", "أفوكادو": "Avocado", "قهوة سوداء أو عربية بلا سكر": "Black or Arabic coffee, no sugar", "طماطم": "Tomatoes", "قرنبيط مطبوخ": "Cooked cauliflower", "بقوليات": "Legumes", "كرة سلة": "Basketball", "تمرين هوائي معتدل": "Moderate cardio", "جرجير": "Arugula", "برغل مطبوخ": "Cooked bulgur", "جسر الأرداف بساق واحدة": "Single-leg glute bridge", "شاورما دجاج (ساندويتش)": "Chicken shawarma (sandwich)", "شاورما دجاج": "Chicken shawarma", "تمرين الضغط": "Push-up", "هرولة مع مشي": "Jog-walk mix", "سحب علوي بالجهاز": "Lat pulldown", "جبن حلوم": "Halloumi cheese", "نط الحبل": "Jump rope", "تمارين مقاومة شديدة": "Hard resistance training", "ضغط الكتف بالجهاز": "Shoulder press machine", "الأرداف والساقان": "Glutes and legs", "أرز بني مطبوخ": "Cooked brown rice", "صعود الدرج": "Stair climbing", "الجسم كله بالتساوي": "Whole body equally", "أجهزة النادي": "Gym machines", "لحم بقري هبر مشوي": "Grilled lean beef", "خلف الفخذ": "Hamstrings", "سبانخ مطبوخة": "Cooked spinach", "الصدر والترايسبس": "Chest and triceps", "بلانك جانبي": "Side plank", "بامية مطبوخة": "Cooked okra", "قرفصاء كأسية بدمبل أو كتلبل": "Goblet squat with dumbbell or kettlebell", "طحينة": "Tahini", "الحشرة الميتة": "Dead bug", "قرفصاء بالبار": "Barbell squat", "تفاح": "Apple", "جهاز إليبتيكال": "Elliptical", "بروكلي مطبوخ": "Cooked broccoli", "تونة معلبة بالماء (مصفّاة)": "Tuna in water (drained)", "تونة معلبة بالماء": "Tuna in water", "رفرفة جانبية بالدمبل": "Dumbbell lateral raise", "تمرين مختصر 15 دقيقة": "Short 15-minute workout", "سحب: ظهر وبايسبس": "Pull: back and biceps", "فاصوليا حمراء مطبوخة": "Cooked red kidney beans", "عسل": "Honey", "أطعمة أضفتها": "Foods you added", "صدر ديك رومي مشوي": "Grilled turkey breast", "بطاطس مسلوقة أو مشوية": "Boiled or baked potato", "تجديف كاياك": "Kayaking", "ملاكمة على الكيس": "Bag boxing", "رفعة رومانية بالدمبل": "Dumbbell Romanian deadlift", "الجذع والظهر": "Core and back", "برتقال": "Orange", "مانجو": "Mango", "الترايسبس والصدر": "Triceps and chest", "الكتف الجانبي": "Side shoulders", "تمرين هوائي متقطع": "Interval cardio", "فول سوداني": "Peanuts", "جري (نحو 10 كم/س)": "Running (about 10 km/h)", "جري": "Run", "بيلاتس": "Pilates", "جسر الأرداف": "Glute bridge", "كوسا مطبوخة": "Cooked zucchini", "تجديف بالكيبل جالسا": "Seated cable row", "زيت زيتون": "Olive oil", "الترايسبس": "Triceps", "تنس طاولة": "Table tennis", "باذنجان مشوي": "Grilled eggplant", "لبن (روب مخفوق)": "Laban (buttermilk)", "لبن": "Laban", "تمرين متقطع عالي الشدة": "High-intensity interval training", "الطائر والكلب": "Bird dog", "تمارين مختارة": "Chosen exercises", "كرة قدم ودية": "Casual football", "الطاولة المعكوسة": "Reverse tabletop", "لحم بقري مفروم قليل الدهن": "Lean minced beef", "جهاز الدرج": "Stair machine", "تمارين منزلية": "Home exercises", "مشي جانبي بشريط مطاطي": "Banded side walk", "سباحة أطوال سريعة": "Lap swimming, fast", "موز": "Banana", "بلانك": "Plank", "شوربة عدس": "Lentil soup", "توفو متماسك": "Firm tofu", "ذرة مسلوقة": "Boiled corn", "الأرداف الجانبية": "Side glutes", "دفع: صدر وكتف": "Push: chest and shoulders", "مقاومة لكامل الجسم": "Full-body resistance", "فراولة": "Strawberries", "ضغط على الركبتين": "Knee push-up", "حمص حبّ مسلوق": "Boiled chickpeas", "جبن قريش": "Cottage cheese", "سكواش": "Squash", "أعلى الظهر والأرداف": "Upper back and glutes", "سمك أبيض مشوي (هامور ونحوه)": "Grilled white fish (hamour or similar)", "سمك أبيض مشوي": "Grilled white fish", "سنوركل": "Snorkeling", "تمديد الأرجل بالجهاز": "Leg extension machine", "ضغط الكتف بلا وزن": "Unweighted shoulder press", "كيك بوكسينغ": "Kickboxing", "الخصر": "Waist", "الكتف": "Shoulders", "سردين معلب (مصفّى)": "Canned sardines (drained)", "سردين معلب": "Canned sardines", "كرة قدم": "Football", "الأرداف وخلف الفخذ": "Glutes and hamstrings", "ضغط الكتف المقلوب (بايك)": "Pike push-up", "ضغط الكتف المقلوب": "Pike push-up", "تمارين مقاومة": "Resistance training", "مشي": "Walk", "جهاز تجديف": "Rowing machine", "البطن العميق": "Deep abs", "ضغط الصدر بالبار": "Barbell bench press", "جزر": "Carrots", "سباحة أطوال متوسطة السرعة": "Lap swimming, moderate", "أسفل الظهر والأرداف": "Lower back and glutes", "البايسبس": "Biceps", "ريشة طائرة ودية": "Casual badminton", "ثني الأرجل بالجهاز": "Leg curl machine", "سمبوسة مقلية": "Fried samosa", "فاصوليا خضراء مطبوخة": "Cooked green beans", "تمارين سويدية متوسطة": "Calisthenics, moderate", "فخذ دجاج مشوي بلا جلد": "Grilled skinless chicken thigh", "سباحة ترفيهية": "Leisure swimming", "بطاطس مقلية": "French fries", "رفع الكعبين بالدمبل": "Dumbbell calf raise", "زبادي قليل الدسم": "Low-fat yogurt", "بلاليط": "Balaleet", "بولينغ": "Bowling", "الصدر والظهر والذراعان": "Chest, back and arms", "ضغط على الجدار": "Wall push-up", "ملفوف": "Cabbage", "أطباق ومشروبات (للتسجيل)": "Dishes and drinks (logging only)", "أطباق ومشروبات": "Dishes and drinks", "الجذع": "Core", "لوز": "Almonds", "رقائق ذرة (غير محلاة)": "Corn flakes (unsweetened)", "رقائق ذرة": "Corn flakes", "ضغط الأرجل بالجهاز": "Leg press machine", "بطاطا حلوة مشوية": "Baked sweet potato", "لبنة": "Labneh"};
const nmK=Object.keys(NMX).sort((a,b)=>b.length-a.length),nmS=x=>{const t=x.trim();if(NMX[t])return x.replace(t,()=>NMX[t]);if(!nmK.length)return x;return x.split(/(، |, | و | and | \+ |:\s)/).map(p=>{const q=p.trim();return NMX[q]?p.replace(q,()=>NMX[q]):p}).join('')};
const nmT=EN?/[\u0621-\u064a]/:/[A-Za-z]{3}/,tx=h=>nmK.length&&nmT.test(h)?h.replace(/(<textarea[\s\S]*?<\/textarea>|<bdi data-u>[\s\S]*?<\/bdi>)|>([^<]+)(?=<)/g,(m,k,t)=>k||(nmT.test(t)?'>'+nmS(t):m)).replace(/aria-label="([^"]*)"/g,(m,t)=>nmT.test(t)?`aria-label="${nmS(t).replace(/^(\S+) (.+)$/,(_,a,b)=>a+' '+(NMX[b]||b))}"`:m):h;
const fem=h=>tx(femH(h));
const langBtn=c=>WEB?`<button class="${c}" data-a="lang" lang="${EN?'ar':'en'}">${EN?'العربية':'English'}</button>`:'';
const langTop=(c='')=>WEB?`<button class="ib lng ${c}" data-a="lang" lang="${EN?'ar':'en'}" aria-label="${EN?'العربية':'English'}" title="${EN?'العربية':'English'}"><span>${EN?'ع':'EN'}</span></button>`:'';
const RKEY='fz-re';
const langGo=async()=>{try{localStorage.setItem('fz-lang',EN?'ar':'en');if(scr==='app'&&pid&&S.p&&mode!=='demo')sessionStorage.setItem(RKEY,JSON.stringify({pid,at:Date.now()}))}catch{}await flush();location.reload()};
 
const langBack=()=>{try{const j=JSON.parse(sessionStorage.getItem(RKEY)||'null');sessionStorage.removeItem(RKEY);return j&&Date.now()-j.at<20000?{pid:j.pid,V:{}}:null}catch{return null}};

 
const co=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`,p_=(d,x='')=>`<path fill-rule="evenodd" d="${d}" ${x}/>`,s_=(d,x='')=>`<path opacity=".42" fill-rule="evenodd" d="${d}" ${x}/>`,ln='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const DUO={
home:p_(co(12,12,5.2))+s_('M10.8 1.2h2.4v3.6h-2.4zM10.8 19.2h2.4v3.6h-2.4zM1.2 10.8h3.6v2.4H1.2zM19.2 10.8h3.6v2.4h-3.6zM4.2 5.900l1.7-1.7 2.5 2.5-1.7 1.700zM15.6 17.300l1.7-1.7 2.5 2.5-1.7 1.700zM18.1 4.200l1.7 1.7-2.5 2.5-1.7-1.700zM6.7 15.600l1.7 1.7-2.5 2.5-1.7-1.700z'),
food:p_('M2.2 11h19.6a9.8 9.8 0 01-5.6 8.6V21H7.8v-1.4A9.8 9.8 0 012.2 11z')+s_('M8.6 9.6C6.6 6.4 8 3.4 11.6 1.8c1.8 3 1.2 6-.8 7.8z'+co(16.6,6.9,2.6)),
move:p_('M5.6 5.5h2a1.4 1.4 0 011.4 1.4v10.2a1.4 1.4 0 01-1.4 1.4h-2a1.4 1.4 0 01-1.4-1.4V6.9a1.4 1.4 0 011.4-1.4zM16.4 5.5h2a1.4 1.4 0 011.4 1.4v10.2a1.4 1.4 0 01-1.4 1.4h-2a1.4 1.4 0 01-1.4-1.4V6.9a1.4 1.4 0 011.4-1.4z')+s_('M9.6 10.4h4.8v3.2H9.6zM1.2 9h2.2v6H1.2zM20.6 9h2.2v6h-2.2z'),
sleep:p_('M20.8 14.8A9.2 9.2 0 119.2 3.2a7.5 7.5 0 0011.6 11.6z')+s_('M17.2 1.8l1.1 2.9 2.9 1.1-2.9 1.1-1.1 2.9-1.1-2.9-2.9-1.1 2.9-1.1z'),
prog:s_('M3 13.5h4.2V21H3zM9.9 10h4.2v11H9.9z')+p_('M16.8 6.4H21V21h-4.2z')+p_('M3 9l5.5-4.2 3.4 2L17 2.6',ln),
plan:s_(co(12,12,10))+p_(co(12,12,6)+co(12,12,2.2)),
rep:s_('M6 3.6h12a2 2 0 012 2V20a2 2 0 01-2 2H6a2 2 0 01-2-2V5.600a2 2 0 012-2z')+p_('M9 1.6h6a1 1 0 011 1v2.2a1 1 0 01-1 1H9a1 1 0 01-1-1V2.600a1 1 0 011-1zM7.4 10h9.200v2H7.400zM7.4 14.400h6v2h-6z'),
set:s_('M3 6h18v2.200H3zM3 15.800h18V18H3z')+p_(co(15.5,7.1,3.4)+co(8.5,16.9,3.4)),
drop:s_('M9 1.600h6v3.200H9z')+p_('M8.6 6h6.800c1.5 1.3 2.2 2.8 2.2 4.600V20a2.2 2.2 0 01-2.2 2.200H8.600A2.2 2.2 0 016.4 20v-9.400C6.4 8.8 7.1 7.3 8.6 6zm.4 6v1.800h6V12zm0 3.400v1.800h6v-1.800z'),
scale:s_('M6.5 3.5h11a4 4 0 014 4v9.5a4 4 0 01-4 4h-11a4 4 0 01-4-4V7.5a4 4 0 014-4z')+p_('M6.6 11.600a6.3 6.3 0 0110.8 0l-2.8 2H13l1-3.6-2.8 3.600H9.400z'),
user:p_(co(9,7.4,4.2))+p_('M1.3 21c0-4.5 3.2-7.4 7.7-7.400s7.7 2.9 7.7 7.400z')+s_('M18 6.5h2.200v2.600h2.600v2.200h-2.600v2.600H18v-2.600h-2.600V9.100H18z'),
play:p_('M7 3.800l13 8.2-13 8.200z'),
pause:p_('M6.5 4h3.5v16H6.5zM14 4h3.5v16H14z'),
ball:s_(co(12,12,10))+p_('M12 7.600l4 2.9-1.5 4.700h-5L8 10.5zM12 2l2.8 1.900L12 6 9.2 3.900zM21.9 10.200l-.6 3.9-2.9-1-.4-3zM2.1 10.200l.6 3.9 2.9-1 .4-3zM6.4 20.300l.5-3.2 3 .3.9 3.200zM17.6 20.300l-.5-3.2-3 .3-.9 3.200z'),
racket:p_(co(9.4,8.8,7.2)+co(6.8,7,1.1)+co(10.2,6,1.1)+co(12.6,8.7,1.1)+co(9.2,9.6,1.1)+co(6.8,11.5,1.1))+s_('M13 14.800l2.2-2.2 6.3 6.300a1.5 1.5 0 01-2.2 2.200z'+co(20,5,2.2)),
shoe:p_('M1.8 8.600c2.2 1.6 4.8 1 6.3-1.800l2.4.3 3.4 4.5 5.8 1.700c1.8.5 2.5 1.7 2.5 3.400H1.800z')+s_('M1.8 18.200h20.400v1a1.6 1.6 0 01-1.6 1.600H3.400a1.6 1.6 0 01-1.6-1.600z'),
timer:s_(co(12,13.5,8.7))+p_('M9.4 1.400h5.200V4H9.400zM10.9 8.200h2.200v5.5l3 2-1.2 1.8-4-2.700z'),
heart:s_('M12 21.400C5 16.3 1.8 12.8 1.8 8.700c0-3 2.3-5.2 5.1-5.2 2.1 0 3.9 1.1 5.1 3 1.2-1.9 3-3 5.1-3 2.8 0 5.1 2.2 5.1 5.2 0 4.1-3.2 7.6-10.2 12.700z')+p_('M1.8 12.200h5l2-3.8 3 7 2.2-4.200h8.2',ln),
medal:s_('M6.6 1.600h4.200L13 7.8 9.6 9.400zM17.4 1.600h-4.200L11 7.800l3.4 1.600z')+p_(co(12,15.3,6.6)+'M12 11.800l1.1 2.3 2.5.3-1.9 1.7.5 2.5-2.2-1.3-2.2 1.3.5-2.5-1.9-1.7 2.5-.3z'),
swim:p_(co(17.6,7.2,2.7)+'M2.6 14.400l7-7 4 1.2-3 3 5.4 3.800c-2 .6-3.6-.2-5-1-2-1.1-4.5-1.3-8.4 0z')+s_('M2 19.200c2-1.6 4-1.6 6 0s4 1.6 6 0 4-1.6 7.6 0',ln.replace('"2"','"2.6"')),
bike:s_(co(5.6,16,4),ln)+s_(co(18.4,16,4),ln)+p_('M5.6 16l4-7.5h6l2.8 7.5M9.6 8.5L12.5 16H5.600M14.6 5.5h2.600M8 8.5h3',ln),
glove:p_('M6.6 8.800C6.6 4.8 9.5 2 13.5 2S20.4 4.8 20.4 8.800c0 3-1 5-2.6 6.800H9C6.5 14.4 2.8 13.8 2.8 10.900c0-1.7 2-2.6 3.8-2.100z')+s_('M8.8 17.200h9.200v3a1.6 1.6 0 01-1.6 1.600h-6a1.6 1.6 0 01-1.6-1.600z'),
palette:p_('M12 2a10 10 0 100 20c1.9 0 2.5-1.3 1.9-2.7-.7-1.7.4-3 2.1-3h2.300c2.2 0 3.7-1.7 3.7-4C22 6.5 17.5 2 12 2z'+co(6.8,11.2,1.5)+co(9.7,6.8,1.5)+co(15,6.9,1.5))
};
Object.assign(DUO,{
flower:s_(co(12,6.2,3.9)+co(17.5,10.2,3.9)+co(15.4,16.7,3.9)+co(8.6,16.7,3.9)+co(6.5,10.2,3.9))+p_(co(12,12,3)),
lotus:s_('M1.8 12.500c3.6-.6 6.6 1 8.2 4-1 2-2.6 2.8-4.2 2.8-2.4-.8-3.8-3.6-4-6.800zM22.2 12.500c-3.6-.6-6.6 1-8.2 4 1 2 2.6 2.8 4.2 2.8 2.4-.8 3.8-3.6 4-6.800z')+p_('M12 4.200c3 3 4.2 6.2 4 9.2-.2 3-1.8 5.2-4 6.4-2.2-1.2-3.8-3.4-4-6.4-.2-3 1-6.2 4-9.200z'),
leaf:p_('M20.8 3.200C9.5 3 3.5 8.5 4.6 18.2 14.5 19.3 20.8 13.5 20.8 3.200z')+s_('M3 21.500c2-5 5.5-9 11-12l.8 1.400C9.8 14 6.8 17.5 5 22z'),
spark:p_('M11 2.500l2.3 6.2 6.2 2.3-6.2 2.300L11 19.500l-2.3-6.200L2.5 11l6.2-2.300z')+s_('M19 14.500l1.2 2.9 2.8 1.1-2.8 1.100L19 22.500l-1.2-2.9-2.8-1.1 2.8-1.100z')});
DUO.fire=p_('M12.5 2c.6 3.8 6 6 6 12.2 0 4.3-2.9 7.3-6.5 7.300s-6.5-3-6.5-7c0-3 1.6-4.7 2.8-6.5.5 1.5 1.2 2.3 2.2 2.700C10.2 7.5 10.8 4.5 12.5 2z')+s_('M12 13c1.6 1.6 2.6 2.8 2.6 4.6 0 1.6-1.1 2.7-2.6 2.700s-2.6-1.1-2.6-2.700c0-1.8 1-3 2.6-4.600z');DUO.bell=p_('M12 2.5c4 0 6.5 2.8 6.5 6.8 0 4.7 2 6 2 7.700H3.500c0-1.7 2-3 2-7.7 0-4 2.5-6.8 6.5-6.800z')+s_('M9 18.500h6a3 3 0 01-6 0z');
DUO.finger='<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 9a8 8 0 0114 1.500c.6 2.5.500 5 .1 7.500M4.5 13.500c.3 1.5.2 3-.2 4.500M8 20.500c.9-2.5 1.1-5 .9-7.500a3.1 3.1 0 016.2-.5c.2 3-.1 5.8-.9 8.500M12 12.800c.2 3-.2 5.7-1 8.2"/></g>';DUO.fzt='<g transform="scale(.375)" fill="none" stroke="#000" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M57 17H14L9.5 47M11.8 31.5H21M40 17L24 47H35.5M48.5 17L44 47M56 46V46.1"/></g>';
const AIC=id=>/^(foot|bask|vol|beach|hand|crick|golf|bowl)/.test(id)?'ball':/^(padel|ten|squash|bad|tt)/.test(id)?'racket':/^(swim|water|kayak|row|snork)/.test(id)?'swim':/^bike/.test(id)?'bike':/^(box|mart|kick)/.test(id)?'glove':/^(walk|brisk|vbrisk|jog|run|hike|stair|nord|rope|climb|skate|dance|aero)/.test(id)?'shoe':/^(res|circ|cali|hiit)/.test(id)?'move':'heart';
 
const THEMES=[['bloom','Soft berry','#9c2f6b','#ffc9b5'],['lav','Lavender','#6d4a9e','#ffd0e4'],['track','Track','#c62f1b','#ffd23f'],['sea','Sea','#00636b','#ffb347'],['pitch','Pitch','#1c6b38','#d8f34e'],['royal','Royal blue','#1f45c4','#ffd23f'],['violet','Violet','#5a2ca8','#ff9ecb'],['sunset','Sunset','#b8400a','#8be8e0'],['rose','Pink','#b3226b','#ffd7a1'],['night','Night','#26304a','#5ee0c5']];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join(''),mixc=(a,b,u)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*u))},lum=h=>{const[r,g,b]=rgb(h).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b},ctr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const fit=(c,on,to,min)=>{let o=c;for(let u=.05;ctr(o,on)<min&&u<=1;u+=.05)o=mixc(c,to,u);return o};
const okHex=h=>/^#[0-9a-f]{6}$/i.test(h||'');
let TH={m:'#c62f1b',a:'#ffd23f'};
const tile=(L,z)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${z}" height="${z}" color="#000">${L.map(([n,x,y,s,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-12 -12)">${DUO[n]}</g>`).join('')}</svg>`)}")`;
const LAY=[[['ball',70,64,2.5,-12],['move',262,250,2.8,-28],['fzt',92,300,3.4,0]],[['racket',232,70,2.7,18],['food',48,196,2.5,-8],['medal',300,150,2.1,10]],[['shoe',160,158,2.8,-14],['drop',330,326,2.4,16],['heart',196,334,2.3,-8],['bike',330,40,2.3,0]]];
const LAF=[[['flower',70,64,2.7,-12],['lotus',262,250,2.9,0],['fzt',92,300,3.4,0]],[['leaf',232,70,2.5,18],['food',48,196,2.4,-8],['spark',300,150,2,0]],[['heart',160,158,2.4,-10],['drop',330,326,2.3,16],['flower',196,334,2.1,20],['shoe',330,40,2.3,0]]];
const defTh=u=>u.sx==='f'?'bloom':'track',setPat=f=>{const r=document.documentElement,L=f?LAF:LAY;if(r.dataset.ly===(f?'soft':'sport'))return;r.dataset.ly=f?'soft':'sport';L.forEach((l,i)=>r.style.setProperty('--p'+i,tile(l,380)));r.style.setProperty('--pa',tile(L.flat(),380))};
function applyTheme(u={}){const t=THEMES.find(x=>x[0]===(u.th||defTh(u)))||THEMES.find(x=>x[0]==='track');setPat((u.ly||(u.sx==='f'?'soft':'sport'))==='soft');const m0=u.th==='own'&&okHex(u.m)?u.m:t[2],a0=u.th==='own'&&okHex(u.a)?u.a:t[3],m=fit(m0,'#ffffff','#000000',4.8),a=fit(a0,'#1d1420','#ffffff',6),r=document.documentElement,set=(k,v)=>r.style.setProperty(k,v);
  TH={m,a};set('--sea',`light-dark(${m},${mixc(m,'#000000',.32)})`);set('--sea2',`light-dark(${mixc(m,'#000000',.15)},${mixc(m,'#000000',.45)})`);set('--lane',`light-dark(${mixc(m,'#ffffff',.2)},${mixc(m,'#ffffff',.05)})`);set('--acc',a);set('--btn',`light-dark(#1d1420,${a})`);
  set('--bgt',`light-dark(${mixc(m,'#ffffff',.82)},${mixc(m,'#120b10',.86)})`);set('--b1',`light-dark(${mixc(m,'#ffffff',.3)},${mixc(m,'#120b10',.35)})`);set('--b2',`light-dark(${mixc(a,'#e08a00',.12)},${mixc(a,'#120b10',.62)})`);set('--b3',`light-dark(${mixc(m,'#ffffff',.5)},${mixc(m,'#120b10',.6)})`);
  r.dataset.bg=u.bg||'both';r.dataset.st=u.st||'bold';r.style.colorScheme=u.sch||'';}
{let u={};try{u=JSON.parse(localStorage.getItem('fz-th')||'{}')}catch{}applyTheme(u)}
const uiNow=()=>({...(S.ui||{}),sx:(S.p?.sex||W?.sex)==='f'?'f':'m'}),keepTheme=()=>{applyTheme(uiNow());try{localStorage.setItem('fz-th',JSON.stringify(uiNow()))}catch{}};
function themeHTML(){const u=S.ui||{},th=u.th||defTh(uiNow()),lyn=u.ly||(isF()?'soft':'sport'),b=(k,v,n,d)=>`<button class="chip" data-a="ui" data-k="${k}" data-v="${v}" aria-pressed="${(u[k]||d)===v}">${n}</button>`;
  return`<section class="stack" id="colors"><h2>${ic('palette')} Colors and background</h2><div class="ths">${THEMES.map(t=>`<button data-a="ui" data-k="th" data-v="${t[0]}" aria-pressed="${th===t[0]}"><span style="background:${t[2]}"><i style="background:${t[3]}"></i></span>${t[1]}</button>`).join('')}</div>
  <h3>Your own colors</h3><div class="grid" style="--c:150px"><label class="fl"><span>Main color</span><input type="color" id="cm" data-col="m" value="${okHex(u.m)&&th==='own'?u.m:(THEMES.find(t=>t[0]===th)||THEMES[0])[2]}"></label><label class="fl"><span>Button and highlight color</span><input type="color" id="ca" data-col="a" value="${okHex(u.a)&&th==='own'?u.a:(THEMES.find(t=>t[0]===th)||THEMES[0])[3]}"></label></div><p class="sm mut">If your color is very light or very dark, we adjust it slightly to keep text readable.</p>
  <h3>Interface style</h3><div class="chips"><button class="chip" data-a="ui" data-k="ly" data-v="sport" aria-pressed="${lyn==='sport'}">Sporty<small>Track and equipment</small></button><button class="chip" data-a="ui" data-k="ly" data-v="soft" aria-pressed="${lyn==='soft'}">Soft<small>Flowers and curved lines</small></button></div><h3>Background pattern</h3><div class="chips">${b('bg','both','Icons and lines','both')}${b('bg','icons','Icons only','both')}${b('bg','lines','Lines only','both')}${b('bg','none','No pattern','both')}</div><h3>Color strength</h3><div class="chips">${b('st','bold','Vivid','bold')}${b('st','soft','Calm','bold')}</div><h3>Mode</h3><div class="chips">${b('sch','','Match device','')}${b('sch','light','Light','')}${b('sch','dark','Dark','')}</div></section>`}

 
const MUS={"sq1": ["gluteus-maximus", "quadriceps", "erector-spinae"], "sq2": ["gluteus-maximus", "quadriceps", "erector-spinae"], "sq3": ["gluteus-maximus", "quadriceps", "hamstrings"], "sq4": ["gluteus-maximus", "quadriceps", "hamstrings"], "sq5": ["gluteus-maximus", "quadriceps", "erector-spinae"], "hi1": ["gluteus-maximus", "hamstrings"], "hi2": ["gluteus-maximus", "hamstrings", "erector-spinae"], "hi3": ["gluteus-maximus", "hamstrings", "erector-spinae"], "hi4": ["hamstrings", "gastrocnemius"], "hi5": ["gluteus-maximus", "erector-spinae", "hamstrings"], "lu1": ["gluteus-maximus", "quadriceps", "gastrocnemius"], "lu2": ["gluteus-maximus", "quadriceps", "hamstrings"], "lu3": ["gluteus-maximus", "quadriceps", "hamstrings"], "lu4": ["quadriceps"], "lu5": ["gluteus-medius", "gluteus-maximus", "quadriceps"], "ph1": ["pectoralis-major", "anterior-deltoid", "triceps-brachii"], "ph2": ["pectoralis-major", "anterior-deltoid", "rectus-abdominis"], "ph3": ["pectoralis-major", "triceps-brachii", "anterior-deltoid"], "ph4": ["pectoralis-major", "anterior-deltoid", "triceps-brachii"], "ph5": ["pectoralis-major", "anterior-deltoid", "triceps-brachii"], "ph6": ["pectoralis-major", "anterior-deltoid", "triceps-brachii"], "pv1": ["anterior-deltoid", "lateral-deltoid", "trapezius"], "pv2": ["anterior-deltoid", "lateral-deltoid", "trapezius"], "pv3": ["anterior-deltoid", "lateral-deltoid", "trapezius"], "pv4": ["lateral-deltoid", "anterior-deltoid"], "pv5": ["anterior-deltoid", "triceps-brachii", "serratus-anterior"], "lh1": ["latissimus-dorsi", "rhomboids", "biceps-brachii"], "lh2": ["erector-spinae", "gluteus-maximus", "hamstrings"], "lh3": ["latissimus-dorsi", "rhomboids", "biceps-brachii"], "lh4": ["latissimus-dorsi", "rhomboids", "biceps-brachii"], "lv1": ["latissimus-dorsi", "biceps-brachii", "posterior-deltoid"], "lv2": ["latissimus-dorsi", "biceps-brachii", "posterior-deltoid"], "lv3": ["latissimus-dorsi", "pectoralis-major", "triceps-brachii"], "lv4": ["erector-spinae", "gluteus-maximus", "hamstrings"], "co1": ["rectus-abdominis", "transverse-abdominis", "erector-spinae"], "co2": ["rectus-abdominis", "transverse-abdominis", "hip-flexors"], "co3": ["erector-spinae", "transverse-abdominis", "gluteus-maximus"], "co4": ["obliques", "transverse-abdominis", "gluteus-medius"], "co5": ["obliques", "transverse-abdominis", "anterior-deltoid"], "ar1": ["biceps-brachii", "brachialis", "forearm-flexors"], "ar2": ["triceps-brachii"], "ar3": ["triceps-brachii", "anterior-deltoid", "pectoralis-major"], "ar4": ["triceps-brachii"], "ar5": ["pectoralis-major", "triceps-brachii", "anterior-deltoid"], "ca1": ["gastrocnemius", "soleus"], "ca2": ["gastrocnemius", "soleus", "forearm-flexors"]},ONE=["lv4", "co1", "co4"],MN={"abductors": "Hip abductors", "adductors": "Hip adductors", "anterior-deltoid": "Front shoulder", "biceps-brachii": "Biceps", "brachialis": "Brachialis", "brachioradialis": "Forearm", "erector-spinae": "Lower back", "forearm-extensors": "Back of forearm", "forearm-flexors": "Front of forearm", "gastrocnemius": "Calves", "gluteus-maximus": "Glutes", "gluteus-medius": "Side glutes", "hamstrings": "Hamstrings", "hip-flexors": "Hip flexors", "infraspinatus-teres-minor": "Deep shoulder", "lateral-deltoid": "Side shoulders", "latissimus-dorsi": "Lats", "obliques": "Waist", "pectoralis-major": "Chest", "posterior-deltoid": "Rear shoulder", "quadriceps": "Quadriceps", "rectus-abdominis": "Abs", "rhomboids": "Mid back", "serratus-anterior": "Serratus", "soleus": "Lower leg", "tibialis-anterior": "Shin", "transverse-abdominis": "Deep abs", "trapezius": "Upper back", "triceps-brachii": "Triceps"};
const one=id=>ONE.includes(id),src=(id,u)=>`img/${id}-${one(id)?0:u}.webp`;
const pic=(s,alt,eager)=>`<img class="fig" src="${s}" alt="${alt}" width="512" height="512" decoding="async" ${eager?'':'loading="lazy"'}>`;
const figs2=(id,n)=>one(id)?`<figure style="grid-column:1/-1;max-width:340px;width:100%;margin:auto">${pic(src(id,0),n)}<figcaption>Hold this position</figcaption></figure>`:`<figure>${pic(src(id,0),n+': start')}<figcaption>1. Start</figcaption></figure><figure>${pic(src(id,1),n+': finish')}<figcaption>2. Finish</figcaption></figure>`;
const musc=id=>`<div class="mus">${(MUS[id]||[]).map((m,i)=>`<figure>${pic('img/m-'+m+'.webp',MN[m])}<figcaption>${MN[m]}${i?'':'<br><span class="mut">Main</span>'}</figcaption></figure>`).join('')}</div>`;
const APIC={walk:'walking',brisk:'walking',bike:'cycling',bikel:'cycling',bikes:'stationary-bike',rope:'jump-rope',ell:'elliptical-trainer',row:'rowing-machine'};

 
const CV='2026-12-17',CNS=[
 ['age','I am 18 or older','To check you can register. The platform is for adults only.',1,'terms'],
 ['terms','I agree to the terms of use','To set out how you use the platform and the limits of its service.',1,'terms'],
 ['disc','I understand the disclaimer','To confirm you know the results are estimates for education and fitness, not a medical prescription.',1,'disclaimer'],
 ['data','I agree to processing of my basic data','Nickname, age, sex, height, goal, activity level and food preferences, to calculate your plan.',1,'processing'],
 ['sens','I agree to processing of sensitive data','Weight and logs of food, activity and sleep may count as health-related data. We use them to show your progress and adjust the plan.',1,'sensitive'],
 ['store','I agree to storing my data outside Bahrain','Your log is stored with the Claude platform, and its servers may be outside Bahrain.',1,'privacy'],
 ['meas','I agree to storing waist, hip and chest measurements','To chart changes in measurements. Optional, and refusing does not affect your account.',0,'sensitive']];
if(WEB)CNS.splice(CNS.findIndex(x=>x[0]==='store'),1);
const REQ=CNS.filter(x=>x[3]).map(x=>x[0]),RET=[[6,'6 months'],[12,'1 year'],[24,'2 years'],[60,'5 years']];
let CW={},ADM=null,admOn=false,legOn=false,ownerV=true;
const cOn=(s,k)=>!!s?.cons?.[k]?.on,needC=s=>!!s?.p&&(REQ.some(k=>!cOn(s,k)||s.cons[k].v!==CV)||s.p.scr==null);
const setC=(s,k,on)=>{const at=new Date().toISOString(),r={on:!!on,at,v:CV};s.cons={...(s.cons||{}),[k]:r};s.clog=[...(s.clog||[]),{k,...r}].slice(-200)};
const tsF=t=>new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeStyle:'short'}).format(new Date(t));
 
const HOLD={q:'You said you have something that needs a specialist’s supervision, or preferred not to answer.',bmi:'Your current weight for your height is outside the range these general calculations suit.',fast:'Your weight is dropping faster than suits a general program.',low:'The food logged in recent days is far below what suits a general program.'};
function held(){if(mode==='demo'||!S.p)return null;return memo.hd!==undefined?memo.hd:memo.hd=(()=>{const p=P();if(p.scr==='q')return'q';const b=bmi(wNow(),p.h);if(b<18.5||b>=40)return'bmi';
 const t=today(),ws=Object.keys(D).filter(d=>D[d]?.w&&d<=t&&diffD(d,t)<21&&diffD(p.start0||p.start,d)>=14).sort().map(d=>({d,w:D[d].w}));if(ws.length>=6&&diffD(ws[0].d,ws.at(-1).d)>=10&&slope(ws)*7<-.015*ws[0].w)return'fast';
 const fd7=Array.from({length:7},(_,i)=>D[addD(t,-i-1)]).filter(d=>new Set((d?.food||[]).map(x=>x.s)).size>=3);if(fd7.length>=5&&avg(fd7.map(d=>sum(d.food.map(x=>x.k))))<1000)return'low';return null})()}
const SCQ=()=>`<div class="stack" style="--g:8px"><h3>Do you have a condition that needs a specialist’s supervision?</h3><p class="sm mut">Such as a chronic disease, pregnancy or breastfeeding, a current or past eating disorder, a recent injury, or medicine that affects weight, blood sugar or blood pressure. We do not ask for or store the name of the condition.</p><div class="chips">${[['ok','No'],['q','Yes'],['q2','Prefer not to answer']].map(x=>`<button type="button" class="chip" data-a="scr" data-v="${x[0]}" aria-pressed="${(W||CW).scr0===x[0]}">${x[1]}</button>`).join('')}</div>${/^q/.test((W||CW).scr0||'')?'<div class="alert">We will pause the personalized meal and exercise program. Logging and the general libraries stay available. See a licensed doctor or dietitian for a plan that suits you.</div>':''}</div>`;
const vHold=()=>`<div class="wrap sec stack" style="--g:20px"><h1>We paused automatic personalization</h1><div class="alert stack" style="--g:8px"><p><b>${HOLD[held()]}</b></p><p>The platform does not diagnose or treat, and this needs assessment by a licensed doctor or dietitian. If you have chest pain, fainting or severe shortness of breath, call an ambulance on 999.</p></div><section class="stack"><h2>What you can use now</h2><div class="grid" style="--c:150px"><button class="btn o" data-a="qWater">${ic('drop')} Cup of water</button><button class="btn o" data-a="qWeigh">${ic('scale')} Weight</button><a class="btn o" style="text-decoration:none" href="#sleep">${ic('sleep')} Sleep</a><button class="btn o" data-a="holdGo" data-v="move">${ic('move')} Exercise library</button><button class="btn o" data-a="holdGo" data-v="food">${ic('food')} Recipe library</button></div><p class="sm mut">The libraries are general information, so ask your specialist what suits you. We deleted nothing from your log.</p></section><div class="row"><button class="btn" data-a="csv">Download my log to show a specialist</button>${held()==='q'?'<button class="btn o" data-a="scrAgain">My answer has changed</button>':'<button class="btn o" data-a="editP" data-v="0">Review my data</button>'}</div></div>`;
const BUN=()=>CNS.filter(x=>x[0]!=='age'&&x[0]!=='meas');
const cForm=()=>{const has=S.p&&(Object.keys(S.p.meas||{}).length||Object.values(D).some(d=>d?.meas));return`<div class="stack" style="--g:10px"><label class="cns"><input type="checkbox" data-cn="age" ${CW.age?'checked':''}><span><b>I am 18 or older</b></span></label><label class="cns"><input type="checkbox" data-cn="all" ${CW.all?'checked':''}><span><b>I agree to the terms and to processing my data, including:</b><ul class="sm">${BUN().map(x=>`<li><b>${x[1].replace(/^(I agree to|I understand) /,'')}:</b> ${x[2]} <a href="#legal-${x[4]}">Details</a></li>`).join('')}${has?'<li><b>Storing body measurements</b> you recorded earlier.</li>':''}</ul></span></label></div>`};
const vCons=()=>`<div class="wrap sec"><section class="stack" style="--g:20px;max-width:860px;margin:auto"><h1>Your consent first</h1><p>We collect nothing before this step. You can withdraw any item later in Settings.</p>${cForm()}<div id="cerr" class="err" role="alert"></div><p class="sm mut">If you do not agree we will not create an account, and you can browse the demo without entering data.</p><div class="row sp"><button class="btn o" data-a="cBack">Back</button><button class="btn a" data-a="cNext">Continue</button></div></section></div>`;
const vGate=()=>{const old=S.p.chr!=null||(S.p.flags||[]).length||S.p.rhr||S.p.bf||S.p.chrT;return`<div class="wrap sec"><section class="stack" style="--g:20px;max-width:860px;margin:auto"><h1>${S.cons?'Complete your consents':'We updated our privacy policy'}</h1><p>Your account is paused and your data is kept as it is. We will not process it before you agree.</p>${cForm()}${SCQ()}${old?'<div class="alert"><b>Data we will delete when you continue:</b> your answers about diseases and health conditions, resting heart rate and entered body fat. We no longer collect them.</div>':''}<p class="sm mut">We keep your daily log for ${N(S.ret||24)} months, then delete older entries. You can change this in Settings.</p><div id="cerr" class="err" role="alert"></div><button class="btn a" data-a="gOk">Continue</button><div class="row"><button class="btn o" data-a="backup">Download a copy of my data</button><button class="btn o" data-a="logout">Exit</button><button class="btn d" data-a="wipe">Delete account</button></div></section></div>`};
const cMiss=()=>[['age','Confirm your age'],['all','Agree to the terms and data processing']].filter(x=>!CW[x[0]]).map(x=>x[1]),cAll=()=>{const has=S.p&&(Object.keys(S.p.meas||{}).length||Object.values(D).some(d=>d?.meas));CNS.forEach(x=>CW[x[0]]=x[0]==='age'?!!CW.age:x[0]==='meas'?!!(CW.all&&has):!!CW.all)};
 
async function rewrite(ms){if(mode==='local'){ALL[pid]={S,D};lsSave();return true}if(mode!=='db')return true;const i=pid,DD=D;try{await flush();for(const m of ms){const id=pre(i)+'m'+m,o=monthDoc(DD,m);if(Object.keys(o.days).length)await store.doc(id).set(clean(o));else if(exists.has(id)){await store.doc(id).delete();exists.delete(id)}}return true}catch{toast('Deletion was not completed. Try again');return false}}
const months=f=>[...new Set(Object.keys(D).filter(f).map(d=>d.slice(0,7)))];
async function purgeMeas(){const ms=months(d=>D[d]?.meas);for(const d in D)if(D[d]?.meas)delete D[d].meas;P().meas={};save('main');return rewrite(ms)}
async function retain(){const n=S.ret||24,c=new Date();c.setMonth(c.getMonth()-n,1);const cut=iso(c).slice(0,7),ms=months(d=>d.slice(0,7)<cut);if(!ms.length)return;for(const d of Object.keys(D))if(d.slice(0,7)<cut)delete D[d];await rewrite(ms)}

const LG={
privacy:['Privacy policy',[['Who we are','Fitness Zone Track is a personal tool for tracking and fitness education. Data controller: Khaled Alhamri, Kingdom of Bahrain. An official contact address will be added here before public release. This is currently a private version.'],['What we collect','A name you choose (a nickname is enough), age, sex, height and weight, your goal, activity level and food preferences, and the food, water, steps, activity, sleep and notes you log. Waist, hip and chest are optional and need separate consent.'],['What we do not collect','We do not ask for an ID number, phone or email, personal or body photos, medical reports, or names of diseases or medicines. We do not read your location. If you import a GPX file yourself, we keep the distance, time and a simplified route shape.'],['Why','To estimate food and exercise, show your progress and remind you. We do not sell your data or use it for marketing or advertising.'],['Artificial intelligence','Suggestions are calculated inside the page with fixed equations and rules. We do not send your data to any AI model or use it to train one.'],['Where it is stored','In the storage linked to the Claude account that opened the link, run by Anthropic under its own privacy policy. Servers may be outside Bahrain, so we ask for separate consent. If you are not signed in to Claude, data is kept only in your browser.'],['Who can see it','You, and anyone using the same Claude account. The PIN separates accounts in the interface and does not replace locking your device and protecting your Claude account.'],['Your rights','You can view, download, correct and delete your data, withdraw consent, object to processing, and ask for a review of any automated result that affects you. Most of this is available at once in Settings. You can also complain to the Personal Data Protection Authority in Bahrain.']]],
terms:['Terms of use',[['Who it is for','Adults aged 18 and over. Do not create an account for a minor, or for anyone without their knowledge and consent.'],['What it offers','Estimates, general libraries and self-tracking. It is not a medical center, nutrition clinic or treatment provider, and has no license or approval from any government body.'],['Your responsibility','Enter correct data, protect your PIN and stop any exercise that causes pain.'],['What is not allowed','Entering someone else’s account, or using the platform to assess or treat other people.'],['Changes','If these terms change in a way that matters, we ask for your consent again before you continue.']]],
processing:['Consent to data processing',[['What you agree to','Using your chosen name, age, sex, height, goal, activity level and food preferences to estimate your needs and suggest general meals and exercise.'],['Is it required','The platform cannot calculate a plan without it. If you do not agree, no account is created and nothing else follows.'],['How to withdraw','In Settings, then My consents. The account stops at once, then you choose to delete your data or agree again. Withdrawal does not affect the lawfulness of what came before.'],['Automated decisions','The platform may pause personalization automatically when a risk sign appears. You can review and correct your data if you think the result is wrong.']]],
sensitive:['Sensitive data notice',[['What it means','The law treats any health-related data as sensitive. As a precaution we treat weight, measurements and logs of food, activity and sleep this way.'],['What we do not store','Names of diseases and medicines, pregnancy and test results. We ask one general safety question and store only whether personalization is paused.'],['Optional measurements','Waist, hip and chest are stored only with separate consent, and withdrawing it deletes them.'],['Before public release','The platform will not open to the public before the required notification and any permit the authority asks for.']]],
deletion:['Deleting your account and data',[['How to delete','In Settings, then Delete this account. We do not ask for a reason.'],['What is deleted','Your profile, consents and all daily logs, from the platform’s storage, as soon as you confirm. This cannot be undone.'],['What is outside our control','Files you downloaded to your device, and any backups kept by the hosting company under its policy.'],['Deleting part of your data','You can delete any food or activity from its log, and delete measurements by withdrawing that consent.']]],
retention:['Data retention',[['Daily log','Kept for 24 months, and you can choose another period in Settings. Older entries are deleted when you open your account.'],['Profile','Kept while your account exists and deleted with it.'],['Consent log','Kept with the account to show what you agreed to and when, and deleted with it.'],['Unused account','Deletion runs when the account is opened, so an abandoned account is not deleted automatically. Delete it yourself if you no longer need it.']]],
disclaimer:['Medical, nutrition and exercise disclaimer',[['For education and general fitness','All numbers and suggestions are estimates. They are not a diagnosis, treatment, or medical or dietary prescription.'],['Who automatic personalization does not suit','People with a chronic disease or injury, pregnant or breastfeeding women, people with an eating disorder, and people taking medicine that affects weight, blood sugar or blood pressure. They need a licensed specialist.'],['Food','Calorie values are reference values and may differ from your food. Excluding an item is not enough to manage an allergy, so read labels. We do not recommend any medicine or supplement.'],['Exercise','Build up gradually, and stop if you feel sharp pain, dizziness or unusual shortness of breath. In an emergency call 999.'],['Weight','We do not offer harsh diets. We set a minimum for calories and a maximum for pace. We do not guarantee a specific result.']]],
breach:['Handling a data breach',[['Containment','Closing access to the link, changing sign-in details and keeping what is needed for the investigation.'],['Assessment','Identifying the data affected, its owners and the likely harm, and documenting the incident even if it need not be reported.'],['Reporting','Notifying the Personal Data Protection Authority within 72 hours of learning of the breach, unless it is unlikely to affect the rights of data owners.'],['Telling you','We explain what happened, which data was affected and what you should do.'],['After the incident','Fixing the cause and updating this page and the procedures.']]]};
if(WEB){const st=(k,t,x)=>{const r=LG[k][1].find(y=>y[0]===t);if(r)r[1]=x};
 st('privacy','Who we are','Fitness Zone Track is a tool for self-tracking and fitness education. Responsible person: Khaled Alhamri, Kingdom of Bahrain. An official contact address will be added here before it is announced to the public.');
 st('privacy','What we do not collect','We do not ask for an ID number, phone or email, personal or body photos, medical reports, or names of diseases or medicines. We read your location only if you turn on GPS yourself during a walk or run, and keep the distance and a simplified route shape without coordinates. We use the motion sensor to count steps during an activity only if you turn it on. Fingerprint or face sign-in is checked by your phone, and your fingerprint never reaches us.');
 st('privacy','Where it is stored','Only in your device’s browser. Your logs never reach us or a server. If you clear browser data they are lost, so download a backup regularly. Loading the page goes through the hosting company and Google Fonts, which may record your internet address.');
 st('privacy','Who can see it','You, and anyone using your device. The PIN separates accounts in the interface and does not encrypt the data, so lock your device.');
 st('sensitive','Before public release','Your data stays on your device and we do not see it. Any future feature that sends it to a server will need new consent and completed legal requirements.');
 st('deletion','What is deleted','Your profile, consents and all daily logs on this device, as soon as you confirm. This cannot be undone.');st('deletion','What is outside our control','Files you downloaded or shared, and events you added to your phone calendar.');
 st('breach','Containment','Taking down the site or affected feature, changing hosting sign-in details and keeping what is needed for the investigation.')}
const lgH=()=>{const h=location.hash.slice(1);return/^legal/.test(h)||h==='admin'?h:null};
function vLegal(h){const k=h.slice(6),x=LG[k];return`<div class="wrap sec stack" style="--g:20px"><button class="btn o" style="justify-self:start" data-a="lgBack">${ic('pv')} Back</button>${x?`<h1>${x[0]}</h1><p class="sm mut">Version <bdi dir="ltr">${dig(CV)}</bdi>. With regard to Bahrain’s Personal Data Protection Law No. 30 of 2018. Initial draft not reviewed by a lawyer. The Arabic version prevails.</p><section class="stack" style="--g:18px">${x[1].map(y=>`<div><h3>${y[0]}</h3><p>${y[1]}</p></div>`).join('')}</section>`:`<h1>Privacy and terms</h1>`}<section class="stack"><h2>All pages</h2><div class="grid" style="--c:220px">${Object.entries(LG).filter(([i])=>i!==k).map(([i,y])=>`<a class="btn o" style="text-decoration:none" href="#legal-${i}">${y[0]}</a>`).join('')}</div></section></div>`}
const cCard=(s,x,a,v='')=>{const c=s.cons?.[x[0]];return`<div class="fd"><div><b>${x[1]}</b><div class="sm mut">${x[2]}</div><div class="sm"><b style="color:var(${c?.on?'--good':'--mut'})">${c?.on?'Agreed':c?'Withdrawn or refused':'Not requested yet'}</b>${c?', '+tsF(c.at)+', version <bdi dir="ltr">'+c.v+'</bdi>':''}</div></div>${c?.on?`<button class="btn o" data-a="${a}" data-k="${x[0]}" data-v="${v||x[0]}">Withdraw</button>`:x[0]==='meas'&&a==='cOff'?'<button class="btn o" data-a="cOnM">Agree</button>':''}</div>`};
const consHTML=()=>`<section class="stack" id="cons"><h2>My consents</h2><p class="sm mut">The status, purpose and date of each consent. Withdrawing a required one pauses your account until you agree again or delete your data.</p>${CNS.map(x=>cCard(S,x,'cOff')).join('')}${(S.clog||[]).length?`<details><summary>Change log</summary><div>${S.clog.slice().reverse().map(l=>`<p class="sm">${tsF(l.at)}: ${l.on?'Agree':'Withdrawal or refusal'}, ${CNS.find(x=>x[0]===l.k)?.[1]||''}</p>`).join('')}</div></details>`:''}<label class="fl" style="max-width:320px"><span>How long to keep my daily log</span><select id="ret" data-c1="ret">${RET.map(r=>`<option value="${r[0]}" ${(S.ret||24)===r[0]?'selected':''}>${r[1]}</option>`).join('')}</select></label><div class="row"><a class="btn o" style="text-decoration:none" href="#legal">Privacy and terms</a>${!WEB&&ownerV&&mode!=='demo'?'<a class="btn o" style="text-decoration:none" href="#admin">Admin panel</a>':''}</div></section>`;
 
const READY=[[1,'Adults-only registration, with consent not preselected and each item withdrawable'],[0,'Separating sensitive-data consent from the rest before public release'],[1,'Pausing personalization on risk signs'],[1,'No photos, medical reports or disease names'],[1,'Nothing sent to any AI model'],[1,'Registration closed to anyone but the platform owner'],[0,'Notifying the Personal Data Protection Authority before processing (Article 14), if opened to others'],[0,'Asking the authority whether weight and activity data need a prior permit (Article 15)'],[0,'Checking the hosting country and the contract terms (Order 42 of 2022)'],[0,'Real server-side sign-in instead of an interface PIN'],[0,'Automatic backups and a server access log'],[0,'An official contact address for data requests'],[0,'Review of the policies by a Bahraini lawyer']];
const admSave=()=>{if(base==='db')store.doc('admin').set(clean(ADM)).catch(()=>toast('The access log was not saved'));else if(base==='local')try{localStorage.setItem('fz-adm',JSON.stringify(ADM))}catch{}};
const admLog=a=>{ADM.log=[...(ADM.log||[]),{at:new Date().toISOString(),a}].slice(-300);admSave()};
const code=i=>'FZ-'+String(i).slice(-5).toUpperCase();
function vAdmin(){const back=`<button class="btn o" style="justify-self:start" data-a="lgBack">${ic('pv')} Back</button>`;if(WEB||!ownerV||mode==='demo'||base==='load')return`<div class="wrap sec stack">${back}<h1>Admin panel</h1><p>This panel is for the platform owner only.</p></div>`;
 if(!admOn)return`<div class="wrap sec stack" style="--g:20px">${back}<h1>Admin panel</h1><form class="pan n stack" data-s="adm" style="max-width:420px"><p>${ADM?.pin?'Enter the admin PIN.':'Choose a 4-digit admin PIN, different from your account PIN.'}</p><label class="fl"><span>Admin PIN</span><input id="ap" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label><div class="err" id="perr" role="alert"></div><button class="btn a">Sign in</button></form></div>`;
 const l=people();return`<div class="wrap sec stack" style="--g:20px">${back}<h1>Admin panel</h1><section class="stack"><h2>Consents</h2><p class="sm mut">Accounts appear as codes, without names or health data.</p>${l.map(([i,x])=>{const n=REQ.filter(k=>cOn(x.S,k)).length;return`<details><summary><bdi>${code(i)}</bdi>: ${n===REQ.length?'complete':`incomplete (${N(n)} of ${N(REQ.length)})`}</summary><div>${CNS.map(c=>cCard(x.S,c,'admOff',i)).join('')}</div></details>`}).join('')||'<p>No accounts.</p>'}</section>
 <section class="stack"><h2>Readiness for public release</h2>${READY.map(r=>`<div class="fd"><span style="flex:1;min-width:0">${r[1]}</span><b style="color:var(${r[0]?'--good':'--bad'});white-space:nowrap">${r[0]?'Done':'Required'}</b></div>`).join('')}</section>
 <section class="stack"><h2>Admin access log</h2>${(ADM.log||[]).slice(-30).reverse().map(x=>`<p class="sm">${tsF(x.at)}: ${esc(x.a)}</p>`).join('')}</section></div>`}
const LACT={
 lgBack(){admOn=false;location.hash=scr==='app'&&S.p?V.view:''},
 scr(v){(W||CW).scr0=v;if(W){W.scr=v==='ok'?'ok':'q';reW()}else render(true)},
 scrAgain(){editDlg(0)},holdGo(v){if(v==='move')V.move='lib';else V.food='rec';go(v)},
 cBack(){leave();CW={};render();scrollTo(0,0)},
 cNext(){const m=cMiss();if(m.length){$('#cerr').textContent='Still needed: '+m.join(', ')+'.';return}cAll();W.cok=true;W.cw={...CW};CW={};render();scrollTo(0,0)},
 async gOk(){const m=cMiss();if(m.length){$('#cerr').textContent='Still needed: '+m.join(', ')+'.';return}if(!CW.scr0){$('#cerr').textContent='Answer the safety question.';return}
  cAll();CNS.forEach(x=>setC(S,x[0],CW[x[0]]));const p=P(),q=CW.scr0;CW={};for(const k of['chr','chrT','rhr','bf'])delete p[k];p.flags=[];p.scr=q==='ok'?'ok':'q';if(p.bmrEq==='katch')p.bmrEq=null;if(p.pace===3)p.pace=1;p.turboUntil=null;(S.log||[]).forEach(l=>{delete l.prev});const m0=p.meas||{};p.meas=cOn(S,'meas')?Object.fromEntries(['waist','hip','chest'].filter(k=>m0[k]).map(k=>[k,m0[k]])):{};
  bust();save('main');const d=D[today()];if(d){delete d.T;setDay(today(),()=>{})}V.view='today';V.date=today();if(location.hash!=='#today')location.hash='today';render();scrollTo(0,0);if(!cOn(S,'meas'))await purgeMeas();motto()},
 cOff(k){if(mode==='demo')return toast('Available in real accounts');askYes('Withdraw consent',k==='meas'?'We will delete all recorded waist, hip and chest measurements. This cannot be undone.':'Your account will stop at once. Then you choose to delete your data or agree again.','Withdraw consent','cOff2',k)},
 async cOff2(k){shut();setC(S,k,false);save('main');if(k==='meas'){await purgeMeas();render(true);toast('Consent withdrawn and measurements deleted')}else{CW={};render();scrollTo(0,0)}},
 cOnM(){if(mode==='demo')return;setC(S,'meas',true);save('main');render(true);toast('Your consent was recorded')},
 admOff(i,b){const k=b.dataset.k;askYes('Process a withdrawal request',`For account <bdi>${code(i)}</bdi>. Do this only at the account owner’s request.`,'Process withdrawal','admOff2',i+'|'+k)},
 async admOff2(v){shut();const[i,k]=v.split('|'),x=ALL[i];if(!x||!admOn)return;setC(x.S,k,false);if(k==='meas'){x.S.p.meas={};const sp=pid,sS=S,sD=D,sm=mode;pid=i;S=x.S;D=x.D;mode=base;await purgeMeas();pid=sp;S=sS;D=sD;mode=sm;bust()}
  if(base==='db'){dirty.add(i+'|main');flush()}else lsSave();admLog('Withdrew consent ('+CNS.find(c=>c[0]===k)[1]+') for account '+code(i));render(true)}};

 
const RCP=[
['r1','Foul with tomato and egg','b',15,[['ful',150],['tom',100],['oni',20],['egg',50],['oil',5],['ptw',45]],['Cook the onion in the oil, then add the tomato until soft.','Add the beans and cumin and heat for five minutes.','Serve with the boiled egg and bread.']],
['r2','Oatmeal with milk and banana','b',10,[['oat',45],['mlk',240],['ban',80],['wal',10]],['Cook the oats with the milk over low heat for five minutes.','Add sliced banana, walnuts and cinnamon.']],
['r3','Spinach and mushroom omelette','b',12,[['egg',100],['spi',80],['mus',60],['oil',5],['brd',45]],['Sauté the mushrooms and spinach in the oil.','Add the beaten egg and leave until fully set.','Serve with the brown bread.']],
['r4','Greek yogurt with berries and chia','b',5,[['grk',200],['blu',80],['chi',10],['alm',10]],['Mix the yogurt with the chia and leave for five minutes.','Add the berries and almonds.']],
['r5','Labneh with cucumber and brown bread','b',5,[['lab',45],['cuc',100],['tom',80],['ptw',60],['olv',15]],['Spread the labneh on the bread.','Add the vegetables, olives and mint.']],
['r6','Tuna chickpea salad','m',12,[['tun',100],['chp',90],['cuc',100],['tom',100],['let',60],['oil',8]],['Drain the tuna and chickpeas.','Chop and mix the vegetables.','Dress with oil and lemon.']],
['r7','Grilled chicken with rice and salad','m',35,[['chk',130],['ric',160],['tom',100],['cuc',100],['oil',8]],['Season the chicken with lemon, garlic and spices.','Grill until fully cooked inside.','Serve with the rice and salad.']],
['r8','Baked hamour with potatoes','m',35,[['ham',160],['pot',200],['zuc',120],['oil',10]],['Arrange sliced potato and zucchini in an oiled tray.','Bake for 15 minutes at 200°C.','Add the seasoned fish and bake for 12 to 15 minutes.']],
['r9','Salmon with quinoa and broccoli','m',25,[['sal',120],['qui',150],['bro',130],['oil',4]],['Cook the quinoa.','Grill the salmon until it flakes easily.','Steam the broccoli for five minutes.']],
['r10','Lentil and carrot soup','m',30,[['len',200],['car',80],['oni',30],['tom',60],['oil',5]],['Sauté the onion and carrot in the oil.','Add the lentils, tomato, water and cumin.','Cook until soft, then blend.']],
['r11','Bulgur chickpea salad','m',20,[['bul',150],['chp',110],['tom',120],['cuc',80],['oil',8]],['Let the cooked bulgur cool.','Add the chickpeas, vegetables and parsley.','Dress with lemon and oil.']],
['r12','Minced beef with eggplant','m',35,[['min',110],['egp',180],['tom',120],['oni',30],['brr',120]],['Grill the eggplant.','Cook the beef with the onion until done, then add the tomato.','Serve with the brown rice.']],
['r13','Shrimp with vegetables and rice','m',20,[['shr',140],['pep',100],['bro',100],['ric',150],['oil',8]],['Stir-fry the vegetables in the oil for five minutes.','Add the shrimp and garlic until pink.','Serve with the rice.']],
['r14','Okra with lamb','m',45,[['lam',100],['okr',180],['tom',120],['brr',130],['oil',5]],['Cook the lamb in tomato sauce until tender.','Add the okra and cook for 15 minutes.','Serve with brown rice.']],
['r15','Tofu with vegetables','m',20,[['tof',160],['pep',100],['gre',100],['car',60],['ric',140],['oil',8]],['Brown the tofu cubes.','Add the vegetables and ginger.','Serve with the rice.']],
['r16','Sweet potato with beans','m',30,[['swp',220],['kid',130],['tom',80],['avo',50]],['Bake the sweet potato until soft.','Heat the beans with the tomato and spices.','Fill the potato and add the avocado.']],
['r17','Apple with peanut butter','s',3,[['apl',180],['pnb',16]],['Slice the apple.','Serve with unsweetened peanut butter.']],
['r18','Dates and laban','s',2,[['dat',24],['lbn',240]],['Serve the dates with a glass of cold laban.']],
['r19','Hummus with carrot and cucumber','s',5,[['hum',50],['car',80],['cuc',80]],['Cut the vegetables into sticks.','Dip them in the hummus.']],
['r20','Cottage cheese with pineapple','s',3,[['cot',120],['pin',120]],['Put the pineapple pieces over the cheese.']]],RT={b:'Breakfast',m:'Lunch and dinner',s:'Snack'};
const rf=id=>FOODS.find(f=>f.id===id),rMac=r=>addM(r[4].map(([i,g])=>mac(rf(i),g))),rOk=r=>r[4].every(([i])=>foodOk(rf(i),P()));
function recHTML(){const t=V.rec||'',all=RCP.filter(rOk),l=all.filter(r=>!t||r[2]===t);return`<div class="chips">${[['','All'],...Object.entries(RT)].map(x=>`<button class="chip" data-a="rect" data-v="${x[0]}" aria-pressed="${t===x[0]}">${x[1]}</button>`).join('')}</div><div class="grid" style="--c:260px">${l.map(r=>{const m=rMac(r),a=r[4].filter(([i])=>P().pantry.includes(i)).length;return`<button class="pan n" style="border:0;text-align:start;display:grid;gap:8px" data-a="recI" data-v="${r[0]}"><h3>${r[1]}</h3><span class="sm mut">${RT[r[2]]}, ${N(r[3])} min</span>${held()?'':`<span class="num"><b>${N(r10(m.k))}</b> kcal, ${N(m.p)} g protein</span>`}<span class="sm">${a===r[4].length?'You have all its ingredients':`You have ${N(a)} of ${N(r[4].length)} ingredients`}</span></button>`}).join('')}</div>${all.length<RCP.length?`<p class="sm mut">We hid ${N(RCP.length-all.length)} recipes containing items you excluded.</p>`:''}<p class="sm mut">Values are estimates for one serving, calculated from the platform’s reference food table. These are general recipes for education, not a treatment diet.</p>`}
const RACT={rect(v){V.rec=v;render(true)},recI(i){const r=RCP.find(x=>x[0]===i),m=rMac(r);open_(r[1],`<div class="stack"><p class="mut">${RT[r[2]]}, ${N(r[3])} min, one serving</p>${held()?'':`<div class="pan f"><p class="big">${N(r10(m.k))} <span class="sm">kcal (estimate)</span></p><p>Protein source ${N(m.p)} g, carbs ${N(m.c)} g, fat ${N(m.t)} g, fiber ${N(m.b)} g</p></div>`}<h3>Ingredients</h3><ul class="ol">${r[4].map(([f,g])=>`<li>${rf(f).n}: ${N(g)} g</li>`).join('')}</ul><h3>Method</h3><ol class="ol">${r[5].map(x=>`<li>${dig(x)}</li>`).join('')}</ol><p class="sm mut">Rice, legume and meat weights are after cooking. Add salt in moderation.</p>${held()||V.date>today()?'':`<button class="btn a" data-a="recL" data-v="${i}">Log it today</button>`}</div>`)},
 recL(i){const r=RCP.find(x=>x[0]===i),sl=mealSlots(P()),k=sl.find(s=>s.k===r[2])?sl.filter(s=>s.k===r[2]).map(s=>s.i):[slotNow()],n=slotNow(),s=k.includes(n)?n:k[0];setDay(V.date,d=>{d.food=[...(d.food||[]),...r[4].map(([f,g])=>logItem(rf(f),g,s))]});shut();render(true);toast('Logged '+r[1]+' in '+sl[s].n)}};

document.documentElement.lang='en';document.documentElement.dir='ltr';document.title='Fitness Zone Track';{const t=document.querySelector('#demo span'),b=document.querySelector('#demo button');t.textContent='This demo uses generated data and saves nothing.';b.textContent='Start with my data';[['.pb','Loading'],['#nav','Sections'],['#tabs','Quick navigation'],['#mot','Message of the day'],['#ply','Workout player'],['#dlg .ib','Close']].forEach(([q,l])=>document.querySelector(q)?.setAttribute('aria-label',l))}
 
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>iso(new Date()),nowHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
let S={},D={},mode='load',V={view:'today',date:today(),food:'day',move:'day',libG:'',kind:'week',anchor:today(),rep:'perf'},W=null,step=0,store=null;
const num=v=>{const s=String(v??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g,'.').trim();const n=parseFloat(s);return isFinite(n)?n:null};
const N=(x,d=0)=>{if(x==null||!isFinite(x))return'—';const s=Number(x).toLocaleString(false?'ar-BH-u-nu-arab':'en-US',{minimumFractionDigits:0,maximumFractionDigits:d});return s.replace(/^[\u200e\u061c]*-/,'\u200e-')};
const dig=s=>false?String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):String(s);
const fd=(d,o={weekday:'long',day:'numeric',month:'long'})=>new Intl.DateTimeFormat('en-GB',o).format(toD(d));
const short=d=>fd(d,{day:'numeric',month:'short'}),DOW=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const T12=t=>{let[h,m]=t.split(':').map(Number);return dig((h%12||12)+':'+pad(m))+(h<12?' am':' pm')};
const dur=m=>{m=Math.round(m);const h=Math.floor(m/60),r=m%60;return (h?N(h)+' h':'')+(h&&r?' ':'')+(r||!h?N(r)+' min':'')};
const I={home:'<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',food:'<path d="M3 11h18a9 9 0 01-18 0zM8 21h8M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',move:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',sleep:'<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>',prog:'<path d="M4 4v16h16M7 15l4-5 3 3 5-7"/>',plan:'<path d="M5 21V4h12l-2 4 2 4H5"/>',rep:'<path d="M7 9V3h10v6M7 18H4v-8h16v8h-3M7 14h10v7H7z"/>',set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',swap:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="M5 13l4 4L19 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',nx:'<path d="M9 5l7 7-7 7"/>',pv:'<path d="M15 5l-7 7 7 7"/>',user:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M19 8v6M16 11h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',play:'<path d="M7 4l13 8-13 8z"/>',drop:'<path d="M12 3s7 7 7 12a7 7 0 01-14 0c0-5 7-12 7-12z"/>',scale:'<rect x="3" y="4" width="18" height="17" rx="4"/><path d="M8 10a5 5 0 018 0l-4 2z"/>',edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>'};
const ic=n=>DUO[n]?`<svg class="i d" viewBox="0 0 24 24" aria-hidden="true">${DUO[n]}</svg>`:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const VIEWS=[['today','Today','home'],['food','Food','food'],['move','Exercise','move'],['sleep','Sleep','sleep'],['progress','Progress','prog'],['plan','Plan','plan'],['reports','Reports','rep'],['prefs','Settings','set']];
let tt;function toast(m){const t=$('#toast');t.textContent=nmS(isF()?femT(m):m);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
const dlg=$('#dlg');function open_(t,h){$('#dt').textContent=isF()?femT(t):t;$('#db').innerHTML=fem(h);if(!dlg.open)dlg.showModal();$('#db').scrollTop=0;drawAll()}
const shut=()=>dlg.open&&dlg.close();

 
let ALL={},pid=null,scr='splash',base='load';
const dirty=new Set(),fly=new Set(),exists=new Set();let flushing=false,ft,fails=0;
const pre=i=>i==='0'?'':'p-'+i+'-',people=()=>Object.entries(ALL).filter(([,x])=>x.S?.p);
const clean=o=>JSON.parse(JSON.stringify(o));
const monthDoc=(d,m)=>({days:Object.fromEntries(Object.entries(d).filter(([k])=>k.slice(0,7)===m).map(([k,v])=>[k.slice(8),v]))});
function sav(t){const e=$('#sav');if(e)e.textContent=t}
function lsSave(){try{localStorage.setItem('fz-v1',JSON.stringify({ALL}));sav('Saved in this browser')}catch{sav('Could not save');toast('This browser does not allow saving. '+(WEB?'Turn off private browsing and try again':'Sign in to Claude to save your data'))}}
function lsRead(){try{const j=JSON.parse(localStorage.getItem('fz-v1')||'null');if(j?.ALL&&Object.keys(j.ALL).length)return j.ALL;const o=JSON.parse(localStorage.getItem('mizan-v1')||'null');if(o?.S?.p)return{0:{S:o.S,D:o.D||{}}}}catch{}return null}
function save(k){
  if(mode==='demo'||mode==='load'||!pid)return;
  ALL[pid]={S,D};if(mode==='local'){lsSave();return}
  dirty.add(pid+'|'+k);sav('Saving');clearTimeout(ft);ft=setTimeout(flush,500)}
async function flush(){
  if(flushing||!store||!dirty.size)return;flushing=true;
  while(dirty.size){const key=[...dirty][0],[i,k]=key.split('|'),x=ALL[i];dirty.delete(key);if(!x)continue;fly.add(key);
    try{if(k==='main'){await store.doc(pre(i)+'main').set(clean(x.S));exists.add(pre(i)+'main')}
      else{const m=k.slice(0,7),id=pre(i)+'m'+m;
        if(exists.has(id))await store.doc(id).update({days:{[k.slice(8)]:clean(x.D[k]||{})}});
        else{await store.doc(id).set(clean(monthDoc(x.D,m)));exists.add(id)}}
      fly.delete(key);fails=0}
    catch(e){fly.delete(key);dirty.add(key);flushing=false;sav('Not saved yet');
      if(++fails===1)toast('Your last change is not saved yet. We will try again');
      if(e?.code==='invalid_argument'&&fails>1&&!exists.size){base=mode='local';lsSave();localNote();return}
      ft=setTimeout(flush,Math.min(60000,5000*fails));return}}
  flushing=false;sav('Saved')}
addEventListener('visibilitychange',()=>{if(document.hidden)flush()});addEventListener('pagehide',()=>flush());
const busy=k=>dirty.has(k)||fly.has(k);
function takeSnap(q){let ch=false;const seen=new Set();
  q.docs.forEach(s=>{if(s.id==='admin'&&s.data()){ADM=clean(s.data());return}const v=s.data(),r=/^(?:p-([a-z0-9]+)-)?(main|m\d{4}-\d\d)$/.exec(s.id);if(!v||!r)return;exists.add(s.id);const i=r[1]||'0',x=ALL[i]??={S:{},D:{}};
    if(r[2]==='main'){seen.add(i);if(!busy(i+'|main')&&JSON.stringify(v)!==JSON.stringify(x.S)){x.S=clean(v);ch=true}}
    else for(const[dd,y]of Object.entries(v.days||{})){const d=r[2].slice(1)+'-'+dd;if(busy(i+'|'+d))continue;if(JSON.stringify(x.D[d])!==JSON.stringify(y)){x.D[d]=clean(y);ch=true}}});
  if(!q.metadata.fromCache)for(const i in ALL)if(!seen.has(i)&&![...dirty,...fly].some(k=>k.startsWith(i+'|'))){delete ALL[i];ch=true}
  if(mode!=='demo'&&pid&&scr==='app'){if(ALL[pid]){S=ALL[pid].S;D=ALL[pid].D}else if(S.p){scr='pick';pid=null;S={};D={}}}
  return ch}
function localNote(){if(WEB)return;const l=$('#local');l.textContent='This view cannot reach your Claude log, so data is kept only in this browser. Sign in to claude.ai and open the link from there to save it to your account.'}
 
const qNow=()=>{const x=qDay();return S.mq==null?x:{...x,q:QT[S.mq*47%QT.length]}};
let moT=0,moN=null;function motto(next){S.mq=(S.mq??Math.floor(Date.now()/864e5))+1;save('main');render(true);const x=qNow(),e=$('#mot');moN=next||null;e.className='';e.innerHTML=fem(`<div class="lg">${LOGO}</div><p>Hello <bdi data-u>${esc(first1(P().name))}</bdi></p><p class="q">${x.q}</p><p class="c">Today’s challenge: ${dig(x.c)}</p><button class="btn a" data-a="motX">Start your day</button>`);e.hidden=false;e.querySelector('button').focus({preventScroll:true});clearTimeout(moT);moT=setTimeout(motX,8000)}
function motX(){const e=$('#mot');if(e.hidden)return;clearTimeout(moT);e.className='out';setTimeout(()=>{e.hidden=true},calm()?0:250);const n=moN;moN=null;n?.()}
const prog=v=>{$('#spb').style.width=v+'%';if(v===100){$('#spt').textContent='';$('#spx').innerHTML=''}};
const t00=Date.now();
function arrive(hot){prog(100,'Ready');const pass=()=>{$('#splash').classList.add('out');setTimeout(()=>$('#splash').hidden=true,400);
    if(scr==='splash'){if(hot?.pid&&ALL[hot.pid]?.S?.p){pid=hot.pid;S=ALL[pid].S;D=ALL[pid].D;mode=base;scr='app'}else if(hot?.W&&hot.step){pid=hot.pid||newId();mode=base;scr='app'}else scr='pick'}
    render()};setTimeout(pass,hot?.V?0:Math.max(0,(matchMedia('(prefers-reduced-motion:reduce)').matches?500:1900)-(Date.now()-t00)))}
const newId=()=>'u'+[...crypto.getRandomValues(new Uint8Array(10))].map(b=>(b%36).toString(36)).join('');
async function boot(hot){
  if(hot?.V){V={...V,...hot.V};W=hot.W;step=hot.step||0}
  prog(30,'Connecting to your log');let first=true;
  const lateT=setTimeout(()=>{if(first){$('#spt').textContent='The connection is slow and we are still trying. Check your internet.';$('#spx').innerHTML='<button class="btn a" data-a="demo">View the demo</button>'}},10000);
  const local=()=>{clearTimeout(lateT);first=false;try{ADM=JSON.parse(localStorage.getItem('fz-adm')||'null')}catch{}base='local';if(mode!=='demo')mode='local';ALL=lsRead()||{};localNote();arrive(hot)};
  let db=null,user=null;
  try{if(globalThis.claude?.use)[db,user]=await Promise.all([claude.use('db'),claude.use('user')])}catch{}
  const id=db&&user?await user.id():null;try{ownerV=id&&user.isOwner?(await user.isOwner())!==false:true}catch{}if(!id)return local();
  try{if(await user.can('data.write')===false)return local()}catch{}
  prog(65,'Opening accounts');store=db.collection('data/users/'+id);
  store.onSnapshot(q=>{
    const ch=takeSnap(q);
    if(first){if(q.metadata.fromCache&&!people().length)return;first=false;clearTimeout(lateT);base='db';if(mode!=='demo'){mode='db';arrive(hot)}return}
    if(ch&&mode==='db'&&!dlg.open&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName||'')&&!(scr==='app'&&!S.p))render(true);
  },()=>{if(first)local();else{sav('Offline');toast('The log connection was lost. Reopen the page before continuing')}});
}
 
 
const FZT=['M57 17H14L9.5 47','M11.8 31.5H21','M40 17L24 47H35.5','M48.5 17L44 47'],fztP=(w,c,x='')=>FZT.map((p,i)=>`<path ${x?`class="${x}" style="--i:${i}" pathLength="100"`:''} d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`).join(''),fztL=(x='')=>`<g ${x?`class="${x}"`:''}>${FZT.map(p=>`<path d="${p}" fill="none" stroke="var(--acc)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 3.4"/>`).join('')}</g>`;
const LOGO=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="var(--acc)"/>${fztP(7,'#1d1420')}${fztL()}<circle cx="56" cy="46" r="4.6" fill="var(--sea)"/></svg>`;
document.querySelectorAll('[data-logo]').forEach(e=>e.innerHTML=LOGO);
const COLS=['#008a94','#5b4bc4','#b86e00','#1c7c3c','#a3326b','#1d1420'],colOf=i=>COLS[[...Object.keys(ALL)].sort().indexOf(i)%COLS.length]||COLS[0];
const first1=n=>String(n||'').trim().split(/\s+/)[0]||'',avat=(n,i)=>`<span class="av" style="--c1:${colOf(i)}">${esc(first1(n).slice(0,1)||'?')}</span>`;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 
$('#splash .logo').innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="var(--acc)"/>${fztP(7,'#1d1420','zd')}${fztL('zl')}<circle class="zc" cx="56" cy="46" r="4.6" fill="var(--sea)"/></svg>`;
 
const EMB=`<svg class="emb" viewBox="0 0 320 320" role="img" aria-label="Fitness Zone Track logo"><circle cx="160" cy="160" r="118" fill="none" stroke="#00000030" stroke-width="44"/><circle cx="160" cy="160" r="118" fill="none" stroke="#ffffff66" stroke-width="2" stroke-dasharray="9 8"/><circle cx="160" cy="160" r="141" fill="none" stroke="#ffffff55" stroke-width="2"/><circle cx="160" cy="160" r="95" fill="none" stroke="#ffffff55" stroke-width="2"/>${[['food',0],['move',90],['sleep',180],['drop',270]].map(([n,a])=>{const r=(a-90)*Math.PI/180,x=160+118*Math.cos(r),y=160+118*Math.sin(r);return`<g transform="translate(${x} ${y})"><circle r="29" fill="#fff"/><g transform="scale(1.45) translate(-12 -12)" fill="currentColor" style="color:var(--sea)">${DUO[n]}</g></g>`}).join('')}<g transform="translate(102 102) scale(1.8125)">${LOGO.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></svg>`;
let anim=null;setInterval(()=>{if(!anim)return;const e=$('#mv');if(!e){anim=null;return}if(anim.on)e.classList.toggle('b')},1300);
 
const P=()=>S.p,allFoods=()=>[...FOODS,...(S.custom||[])],foodBy=id=>allFoods().find(f=>f.id===id);
let memo={};const bust=()=>memo={};
function diag(){return memo.dg??=(()=>{const t=today(),p=P(),traj=trajectory(p),g0=diagnose(p,D,t,{k:2000,p:100,floor:1500},traj);const T=targetsFor(t,g0.now);return{...diagnose(p,D,t,T,traj),traj}})()}
function wNow(){return memo.w??=(()=>{const ws=[];Object.keys(D).sort().forEach(d=>{if(D[d]?.w&&d<=today())ws.push({d,w:D[d].w})});const r=ws.slice(-30);return r.length?trend(r).at(-1).w:P().w0})()}
const obs=()=>memo.ob??=observed(D,today());
function targetsFor(date,w){const p=P(),x=w??wNow(),calc=p.w0+Math.round(x-p.w0),o=obs();
  const dir=GOALS[p.goal].dir,at=dir&&p.target&&(dir<0?x<=p.target:x>=p.target);
  return targets(p,calc,{date,obs:o.ok?o.v:null,atGoal:at})}
const TT=date=>{const d=D[date];return d?.T&&date<today()?{...targetsFor(date),...d.T}:(memo['t'+date]??=targetsFor(date))};
const seOf=s=>({t:s.t,min:s.min,walk:s.walk||0,sm:s.sm||0,sn:s.sn||''});
const ttl=s=>s.t==='walk'&&s.sm?s.sn:WT[s.t];
function sess(date){const d=D[date],p=P();if(d?.se&&date<today())return d.se;
  const s=buildWeek(p)[toD(date).getDay()];
  if(d?.ov)return{...s,t:d.ov,min:d.ov==='lite'?15:p.mins,walk:0,ov:1};
  if(p.liteUntil&&date<=p.liteUntil&&isStr(s.t))return{...s,t:'lite',min:15};return s}
function setDay(date,fn){const d=D[date]=clean(D[date]||{});fn(d);
  if(!d.T||date===today()){bust();const t=targetsFor(date);d.T={k:t.k,p:t.p,c:t.c,f:t.f,water:t.water};const s=sess(date);d.se=seOf(s)}
  bust();save(date)}
const score=date=>{const d=D[date]||{};return dayScore(d,TT(date),sess(date),P())};
function mealPlan(date){const p=P(),k='mp'+date;return memo[k]??=buildDay(p,TT(date),allFoods(),date+'|'+(S.seed?.[date]||0),S.picks?.[date]||{})}
const portion=(f,g)=>f.u?`${g/f.ug===.5?'half a':g===f.ug?'':N(g/f.ug,1)} ${f.u} (${N(g)} g)`:`${N(g)} g`;
const aMin=d=>sum((d?.act||[]).map(a=>a.min))+(d?.wo?.done?(d.wo.min||0):0);
const aerMin=d=>sum((d?.act||[]).map(a=>/^res/.test(a.id)?0:a.v?a.min*2:a.min))+(d?.wo?.done&&!isStr(d.se?.t||'')?(d.se?.t==='int'?d.wo.min*2:d.wo.min):0);
const slp=d=>d?.sl?.bed&&d.sl.wake?span(d.sl.bed,d.sl.wake):0;
const kOut=(d,w)=>sum((d?.act||[]).map(a=>a.k||0))+(d?.wo?.done?(d.wo.k||0):0);

 
let CH=[];const chart=o=>{CH.push(o);return`<div class="ch" data-c="${CH.length-1}" style="height:${o.h||220}px"></div>`};
function nice(a,b,n=4){if(a===b){a-=1;b+=1}const r=(b-a)/n,p=10**Math.floor(Math.log10(r)),s=[1,2,2.5,5,10].map(x=>x*p).find(x=>x>=r);const lo=Math.floor(a/s)*s,o=[];for(let v=lo;v<=b+s*.999;v+=s)o.push(+v.toFixed(6));return o}
function drawChart(el){const o=CH[el.dataset.c];if(!o)return;const w=el.clientWidth,h=o.h||220;if(!w)return;
  const L=44,R=10,TP=14,B=28,n=o.x.length,vals=o.series.flatMap(s=>s.v).filter(v=>v!=null);if(o.ref!=null)vals.push(o.ref);
  if(!o.series.flatMap(s=>s.v).some(v=>v!=null)){el.innerHTML=`<p class="mut" style="direction:ltr;padding:30px 0;text-align:center">${o.empty||'No data in this period yet.'}</p>`;return}
  const bar=o.type==='bar',tk=nice(bar?0:Math.min(...vals),Math.max(...vals)),lo=tk[0],hi=tk.at(-1),Y=v=>TP+(h-TP-B)*(1-(v-lo)/(hi-lo)),bw=(w-L-R)/n,X=i=>L+(n===1?(w-L-R)/2:bar?bw*(i+.5):(w-L-R)*i/(n-1));
  let s=tk.map(t=>`<line x1="${L}" x2="${w-R}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/><text x="${L-6}" y="${Y(t)+4}" text-anchor="end" font-size="12.5" fill="var(--mut)">${N(t,1)}</text>`).join('');
  const every=Math.ceil(n/Math.max(2,Math.floor((w-L)/62)));for(let i=0;i<n;i+=every)s+=`<text x="${clamp(X(i),L+14,w-18)}" y="${h-7}" text-anchor="middle" font-size="12.5" fill="var(--mut)">${esc(o.lab[i])}</text>`;
  o.series.forEach(q=>{
    if(bar)q.v.forEach((v,i)=>{if(v==null||v<=lo)return;const bwid=Math.min(26,bw*.66),y=Y(v),r=Math.min(4,bwid/2);s+=`<path d="M${X(i)-bwid/2} ${Y(lo)}V${y+r}q0 ${-r} ${r} ${-r}h${bwid-2*r}q${r} 0 ${r} ${r}V${Y(lo)}z" fill="${q.c}"/>`});
    else{let d='',pen=false;q.v.forEach((v,i)=>{if(v==null){if(!q.join)pen=false;return}d+=(pen?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1);pen=true});
      if(!q.dots)s+=`<path d="${d}" fill="none" stroke="${q.c}" stroke-width="${q.dash?2:2.6}" ${q.dash?'stroke-dasharray="2 6"':''} stroke-linejoin="round" stroke-linecap="round"/>`;
      if(q.dots||n<=31&&!q.dash)q.v.forEach((v,i)=>{if(v!=null)s+=`<circle cx="${X(i)}" cy="${Y(v)}" r="${q.dots?2.6:3.6}" fill="${q.c}" ${q.dots?'opacity=".45"':''}/>`})}});
  if(o.ref!=null)s+=`<line x1="${L}" x2="${w-R}" y1="${Y(o.ref)}" y2="${Y(o.ref)}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="6 5"/>`;
  el.innerHTML=`<svg height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.name)}">${s}<line class="cx" y1="${TP}" y2="${h-B}" stroke="var(--mut)" opacity="0"/></svg><div class="tip"></div>`;
  const tip=el.querySelector('.tip'),cx=el.querySelector('.cx');
  el.onpointermove=e=>{const x=e.clientX-el.getBoundingClientRect().left,i=clamp(bar?Math.floor((x-L)/bw):Math.round((x-L)/((w-L-R)/Math.max(1,n-1))),0,n-1);
    const t=o.series.filter(q=>q.v[i]!=null).map(q=>`${q.n}: ${N(q.v[i],o.dp??0)} ${o.u||''}`);tip.innerHTML=esc(o.full?.[i]||o.lab[i])+'<br>'+(t.map(esc).join('<br>')||'No entry');tip.style.opacity=1;const tw=tip.offsetWidth;tip.style.left=clamp(X(i)-tw/2,0,w-tw)+'px';cx.setAttribute('x1',X(i));cx.setAttribute('x2',X(i));cx.setAttribute('opacity',1)};
  el.onpointerleave=()=>{tip.style.opacity=0;cx.setAttribute('opacity',0)}}
const drawAll=()=>document.querySelectorAll('.ch').forEach(drawChart);let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(drawAll,120)});
const leg=a=>`<div class="lg">${a.map(([c,n])=>`<span><i style="--c1:${c}"></i>${n}</span>`).join('')}</div>`;

function dial(date,night){const p=P(),s=sleepPlan(p,date),mt=mealTimes(p,date),ss=sess(date),d=D[date]||{},R=138,C=190;
  const pt=(m,r)=>{const a=(m/1440*360+90)*Math.PI/180;return[C+r*Math.cos(a),C+r*Math.sin(a)]};
  const arc=(a,b,r)=>{const l=((b-a)+1440)%1440,[x,y]=pt(a,r),[u,v]=pt(a+l,r);return`M${x} ${y}A${r} ${r} 0 ${l>720?1:0} 1 ${u} ${v}`};
  let o=`<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="#ffffff1c" stroke-width="34"/><path d="${arc(hm(s.bed),hm(s.wakeN),R)}" stroke="#a89ff5" stroke-width="34" fill="none" stroke-linecap="round"/>`;
  if(ss.t!=='walk'||ss.min){const t=hm(p.trainT||'17:00');o+=`<path d="${arc(t,t+Math.max(25,ss.min),R)}" stroke="#ff7ca1" stroke-width="34" fill="none"/>`}
  for(let h=0;h<24;h++){const[a,b]=pt(h*60,R-26),[c,e]=pt(h*60,R-(h%6?31:36));o+=`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="#ffffff${h%6?'55':'cc'}" stroke-width="2"/>`}
  [[0,'12 am'],[360,'6 am'],[720,'12 pm'],[1080,'6 pm']].forEach(([m,t])=>{const[x,y]=pt(m,R+36);o+=`<text x="${clamp(x,18,362)}" y="${y+5}" text-anchor="middle" font-size="13.5" fill="#ffe3dd">${dig(t)}</text>`});
  mt.forEach((t,i)=>{const[x,y]=pt(hm(t),R),done=(d.food||[]).some(f=>f.s===i);o+=`<circle cx="${x}" cy="${y}" r="13" fill="${done?'#ff8a3c':'#7d1c0d'}" stroke="#ff8a3c" stroke-width="4"/>${done?`<path d="M${x-5} ${y}l4 4 7-8" stroke="#2a1200" stroke-width="3" fill="none"/>`:''}`});
  if(date===today()){const[a,b]=pt(hm(nowHM()),R-22),[c,e]=pt(hm(nowHM()),R+24);o+=`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`}
  const T=TT(date),e=eaten(d),left=T.k-e.k;
  o+=night?`<text x="${C}" y="${C-26}" text-anchor="middle" font-size="17" fill="#ffe3dd">Tonight’s bedtime</text><text x="${C}" y="${C+18}" text-anchor="middle" font-size="42" font-weight="800" font-family="Changa,sans-serif" fill="#fff">${T12(s.bed)}</text><text x="${C}" y="${C+46}" text-anchor="middle" font-size="16" fill="#ffe3dd">Wake-up ${T12(s.wakeN)}</text>`:`<text x="${C}" y="${C-28}" text-anchor="middle" font-size="16" fill="#ffe3dd">${left>=0?'Calories left':'Over the goal by '}</text><text x="${C}" y="${C+20}" text-anchor="middle" font-size="50" font-weight="700" font-family="Changa,sans-serif" fill="#fff">${N(Math.abs(left))}</text><text x="${C}" y="${C+48}" text-anchor="middle" font-size="15" fill="#ffe3dd">of ${N(T.k)} kcal</text>`;
  return`<svg id="dial" viewBox="0 0 380 380" role="img" aria-label="Today’s dial: sleep from ${s.bed} to ${s.wakeN} with meals and exercise">${o}</svg>`}
const mbar=(n,v,t,c,u='g')=>`<div><div class="row sp"><span>${n}</span><span class="num">${N(v)} <span class="mut sm">/ ${N(t)} ${u}</span></span></div><div class="bar" style="--c1:${c}"><i style="width:${clamp(v/t*100,0,100)}%"></i></div></div>`;
const dnav=(max=0)=>`<div class="row"><button class="ib" data-a="dprev" aria-label="Previous day">${ic('pv')}</button><b>${V.date===today()?'Today, ':''}${fd(V.date,{weekday:V.date===today()?undefined:'long',day:'numeric',month:'long'})}</b><button class="ib" data-a="dnext" data-max="${max}" aria-label="Next day" ${diffD(today(),V.date)>=max?'disabled style="opacity:.3"':''}>${ic('nx')}</button>${V.date!==today()?'<button class="btn o" data-a="dtoday">Back to today</button>':''}</div>`;

 
function LN(dt){const p=P(),d=D[dt]||{},T=TT(dt),e=eaten(d),ss=sess(dt),am=aMin(d),sl=slp(d),tm=Math.max(1,ss.min+(ss.walk||0)+(ss.sm||0));
  return[['Food',e.k,T.k,'var(--acc)',N(e.k)+' kcal','of '+N(T.k)],['Activity',am,tm,'#ffffff',N(am)+' min','of '+N(tm)],['Water',d.water||0,T.water,'#7fe9ef',N(d.water||0)+' ml','of '+N(T.water)],['Sleep',sl,p.sleepH*60,'#c9c0ff',sl?dur(sl):'not logged','of '+dur(p.sleepH*60)]]}
function track(dt){const L=LN(dt),left=L[0][2]-L[0][1];let o='';L.forEach((x,i)=>{const z=14+i*20,w=400-2*z,h=270-2*z,r=h/2,v=clamp(x[1]/x[2]*100,0,100),at=`x="${z}" y="${z}" width="${w}" height="${h}" rx="${r}" fill="none" pathLength="100"`;o+=`<rect ${at} stroke="#00000030" stroke-width="15"/>`+(v>0?`<rect ${at} stroke="${x[3]}" stroke-width="15" stroke-linecap="${v<98?'round':'butt'}" stroke-dasharray="${v} 101"/>`:'')});
  return`<svg id="trk" viewBox="0 0 400 270" role="img" aria-label="${L.map(x=>x[0]+' '+x[4]+' '+x[5]).join(', ')}">${o}<path d="M135 6V82" stroke="#fff" stroke-width="3" stroke-dasharray="5 4"/><text x="200" y="117" text-anchor="middle" font-size="16" fill="#ffe3dd">${left>=0?'You have left':'Over the goal by '}</text><text x="200" y="160" text-anchor="middle" font-size="48" font-weight="800" font-family="Changa,sans-serif" fill="#fff">${N(Math.abs(left))}</text><text x="200" y="181" text-anchor="middle" font-size="15" fill="#ffe3dd">kcal</text></svg>`}
const heroLine=(d,ss,e,T,dg)=>dg.st==='done'?'You reached your goal weight. Congratulations.':d.wo?.done?'Today’s workout is done. Finish your water and protein.':ss.t==='walk'?ss.sm?`Your session today is ${esc(ss.sn)}, ${N(ss.sm)} min.`:`Active rest today: ${N(ss.min)} minutes of walking.`:`Today’s workout: ${esc(ttl(ss))}, ${N(ss.min)} min.`;
function vToday(){const p=P(),dt=V.date,d=D[dt]||{},T=TT(dt),e=eaten(d),s=sleepPlan(p,dt),mt=mealTimes(p,dt),ss=sess(dt),mp=mealPlan(dt),sc=score(dt),dg=diag();
  const ev=[[s.wake,'w','Wake up and weigh yourself before breakfast',d.w?`Your logged weight is ${N(d.w,1)} kg`:'After using the bathroom, in light clothes','weigh',!!d.w]];
  mp.meals.forEach((m,i)=>{const l=(d.food||[]).filter(f=>f.s===i);ev.push([mt[i],'f',m.n,l.length?l.map(f=>esc(f.n)).join(', '):m.items.map(x=>`${x.f.n} ${N(x.g)} g`).join(', '),l.length?null:'logMeal:'+i,l.length>0])});
  ev.push([s.caf,'s','Last time for coffee and tea','Late caffeine reduces sleep even six hours later']);
  if(ss.t!=='walk'||ss.min||ss.ov)ev.push([p.trainT||'17:00','m',WT[ss.t],`${N(ss.min)} min${ss.walk?` with ${N(ss.walk)} extra minutes of walking`:''}`,'goMove',!!d.wo?.done]);
  (buildWeek(p)[toD(dt).getDay()].sp||[]).forEach(x=>ev.push([x.at||p.trainT||'17:00','m',esc(x.n),`${N(x.min)} min`,(d.act||[]).some(a=>a.sp===x.k)?null:'goMove',(d.act||[]).some(a=>a.sp===x.k)]));
  ev.push([s.screen,'s','Put screens away and dim the lights','A quiet hour before bed']);ev.push([s.bed,'s','Sleep',`${N(p.sleepH,1)} hours until ${T12(s.wakeN)}`]);
  const rel=t=>(hm(t)-hm(s.wake)+1440)%1440;ev.sort((a,b)=>rel(a[0])-rel(b[0]));
  const n=rel(nowHM()),isT=dt===today();let ni=isT?ev.findIndex(x=>rel(x[0])>=n&&!x[5]):-1;
  const y=addD(today(),-1),ys=y>=p.start?sess(y):null,miss=isT&&ys&&ys.t!=='walk'&&!D[y]?.wo?.done&&ss.t==='walk'&&!d.ov&&hasData(D[y]);
  const lateN=isT&&ss.t!=='walk'&&!d.wo?.done&&ss.t!=='lite'&&hm(nowHM())>hm(p.trainT||'17:00')+90;
  return`<section class="hero"><div class="wrap"><div class="stack" style="--g:14px"><div><h1>${isT?`Hello ${esc(first1(p.name))||'there'}`:'Today’s log'}</h1><p style="font-size:18px">${isT?heroLine(d,ss,e,T,dg):''}</p></div>${isT?qCard():''}${dnav()}${track(dt)}</div><div class="stack" style="--g:20px"><div class="lanel">${LN(dt).map(x=>`<div style="--c1:${x[3]}"><span>${x[0]}</span><b>${x[4]}</b><span class="sm mut">${x[5]}</span></div>`).join('')}</div>
  <div class="row"><button class="btn a" data-a="quick">${ic('plus')} Log now</button><button class="btn o" data-a="scoreInfo">Today’s score <b class="num">${N(sc.v)}%</b></button></div></div></div></section>
  <div class="wrap">${stCards(dt)}${isT&&['late','fast','done'].includes(dg.st)?`<div class="sec"><div class="alert row sp"><div class="grow"><h3>${STX[dg.st][0]}</h3><p>${dg.st==='done'?'Time to lock in the result.':`You are off the path by ${N(Math.abs(dg.gap),1)} kg. We prepared ${N(dg.alt.length)} options.`}</p></div><a class="btn" href="#plan">Review options</a></div></div>`:''}
  ${miss?`<div class="sec"><div class="alert row sp"><div class="grow"><h3>You missed yesterday’s workout</h3><p>Today is active rest, and you can move “${ttl(ys)}” to it.</p></div><div class="row"><button class="btn" data-a="ovr" data-v="${ys.t}">Move it to today</button><button class="btn o" data-a="ovr" data-v="lite">15-minute version</button></div></div></div>`:''}
  ${lateN?`<div class="sec"><div class="alert row sp"><p class="grow">Your workout time has passed. If time is short, four moves in 15 minutes keep you consistent.</p><button class="btn" data-a="ovr" data-v="lite">Switch to the short version</button></div></div>`:''}
  <section class="sec bare"><div class="pan f grid" style="--c:200px">${mbar('Protein',e.p,T.p,'var(--w)')}${mbar('Carbs',e.c,T.c,'var(--f)')}${mbar('Fat',e.t,T.f,'var(--m)')}${mbar('Fiber',e.b,T.fib,'var(--s)')}</div></section>
  <section class="sec grid" style="--c:230px">
   <form class="pan w stack" data-s="weight" style="--g:8px"><h3>${ic('scale')} Weight</h3><div class="row" style="flex-wrap:nowrap"><input id="iw" inputmode="decimal" placeholder="${N(wNow(),1)}" value="${d.w?N(d.w,1):''}" aria-label="Weight in kilograms"><button class="btn">Save</button></div><p class="sm">Trend ${N(wNow(),1)} kg${p.target?`, goal ${N(p.target,1)} kg`:''}</p></form>
   <div class="pan w stack" style="--g:8px"><h3>${ic('drop')} Water and drinks</h3><div class="row sp" style="flex-wrap:nowrap"><span><span class="big">${N(d.water||0)}</span> <span class="sm">/ ${N(T.water)} ml</span></span></div><div class="bar" style="--c1:var(--w)"><i style="width:${clamp((d.water||0)/T.water*100,0,100)}%"></i></div><div class="row"><button class="btn" data-a="water" data-v="250">+ 250 cup</button><button class="btn o" data-a="water" data-v="500">+ 500</button><button class="ib" data-a="water" data-v="-250" aria-label="Remove a cup">${ic('minus')}</button></div></div>
   <div class="pan m stack" style="--g:8px"><h3>${ic(ss.t==='walk'?ss.sm?'ball':'shoe':'move')} ${esc(ttl(ss))}</h3><p><span class="big">${N(ss.min+(ss.sm||0))}</span> min</p><p class="sm">${d.wo?.done?'You did it today':'Scheduled for '+T12(p.trainT||'17:00')}</p><a class="btn" href="#move">${d.wo?.done?'View workout':'Start workout'}</a></div>
   <div class="pan s stack" style="--g:8px"><h3>${ic('sleep')} Last night’s sleep</h3><p><span class="big">${slp(d)?dur(slp(d)):'—'}</span></p><p class="sm">Tonight: sleep ${T12(s.bed)}</p><button class="btn" data-a="logSleep">${slp(d)?'Edit':'Log your sleep'}</button></div>
  </section>
  <section class="sec"><h2>Your ${isT?'day':'Today'}</h2><ol class="tl">${ev.map((x,i)=>`<li class="${isT&&(x[5]||(ni>=0&&i<ni))?'past':''} ${i===ni?'now':''}" style="--c1:var(--${x[1]})"><time>${T12(x[0])}</time><i>${ic({w:'scale',f:'food',m:'move',s:'sleep'}[x[1]])}</i><div><b>${x[2]}</b><div class="sm mut">${x[3]||''}</div></div>${x[5]?`<span style="color:var(--good)" title="Done">${ic('check')}</span>`:x[4]?`<button class="btn o sm" data-a="${x[4].split(':')[0]}" data-v="${x[4].split(':')[1]||''}">${x[4].startsWith('logMeal')?'I ate it':x[4]==='weigh'?'Log':'Open'}</button>`:'<span></span>'}</li>`).join('')}</ol></section>
  <section class="sec"><label class="fl"><span>Today’s note</span><textarea id="note" rows="2" data-c1="note" placeholder="Your mood, energy, or what affected your consistency">${esc(d.note||'')}</textarea></label></section></div>`}
const STX={new:['Still collecting measurements','We need at least 10 days and 4 weigh-ins before judging the path.'],ok:['You are on track','Your weight is within normal variation around your plan.'],late:['You are behind the plan','Pick the option that fits the cause and we will recalculate the path and date.'],fast:['You are ahead of the plan','Going faster is not always better, especially for muscle.'],drift:['Your weight moved away from your maintenance point','Review your average calories and activity.'],done:['You reached your goal weight','']};

 
function vFood(){const p=P(),ho=held(),sub=ho?'rec':V.food,tabs=ho?[['rec','Recipes']]:[['day','Today’s meals'],['week','Week'],['rec','Recipes'],['pantry','My pantry'],['shop','Shopping']];
  return`<div class="wrap sec stack" style="--g:20px"><div class="row sp"><h1>Food</h1>${sub==='day'?dnav(6):''}</div><div class="seg">${tabs.map(t=>`<button data-a="ftab" data-v="${t[0]}" aria-pressed="${sub===t[0]}">${t[1]}</button>`).join('')}</div>${({day:fDay,week:fWeek,pantry:fPantry,shop:fShop,rec:recHTML})[sub](p)}</div>`}
function fDay(p){const dt=V.date,T=TT(dt),d=D[dt]||{},e=eaten(d),mp=mealPlan(dt),mt=mealTimes(p,dt),tot=addM(mp.meals.flatMap(m=>m.items.map(x=>mac(x.f,x.g)))),sv=servings(mp.meals.flatMap(m=>m.items));
  const fut=dt>today();
  return`<div class="pan f grid" style="--c:200px">${mbar('Calories',e.k,T.k,'var(--f)','kcal')}${mbar('Protein',e.p,T.p,'var(--w)')}${mbar('Carbs',e.c,T.c,'var(--f)')}${mbar('Fat',e.t,T.f,'var(--m)')}</div>
  ${mp.miss.length?`<div class="alert">Your list is missing an item from: ${mp.miss.join(', ')}. Add one from My pantry to complete your meals.</div>`:''}
  <div class="row"><button class="btn a" data-a="addFood" ${fut?'disabled':''}>${ic('plus')} Add food</button><button class="btn o" data-a="reroll">${ic('swap')} Suggest other meals</button>${fut?'':'<button class="btn o" data-a="copyY">Copy yesterday’s food</button>'}</div>
  ${mp.meals.map((m,i)=>{const l=(d.food||[]).map((x,j)=>({...x,j})).filter(x=>x.s===i),lm=eaten({food:l}),pm=addM(m.items.map(x=>mac(x.f,x.g)));
   return`<section><div class="row sp"><h2>${m.n} <span class="mut sm">${T12(mt[i])}</span></h2><span class="num">${N(l.length?lm.k:pm.k)} <span class="mut sm">kcal${l.length?'':' suggested'}</span></span></div>
   ${l.length?l.map(x=>`<div class="fd"><div><b>${esc(x.n)}</b><div class="sm mut">${N(x.g)} g, protein ${N(x.p)} g</div></div><div class="row" style="flex-wrap:nowrap"><span class="num">${N(x.k)}</span><button class="ib" data-a="editLog" data-v="${x.j}" aria-label="Edit ${esc(x.n)}">${ic('edit')}</button><button class="ib" data-a="delLog" data-v="${x.j}" aria-label="Delete ${esc(x.n)}">${ic('x')}</button></div></div>`).join('')
   :m.items.map(x=>`<div class="fd"><div><b>${esc(x.f.n)}</b><div class="sm mut">${portion(x.f,x.g)}, protein ${N(x.f.p*x.g/100)} g</div></div><div class="row" style="flex-wrap:nowrap"><span class="num">${N(x.f.k*x.g/100)}</span><button class="ib" data-a="swapF" data-v="${esc(x.key)}" aria-label="Swap ${esc(x.f.n)}">${ic('swap')}</button></div></div>`).join('')+(fut?'':`<div class="row" style="margin-top:10px"><button class="btn" data-a="logMeal" data-v="${i}">${ic('check')} I ate this meal</button><button class="btn o" data-a="addFood" data-v="${i}">I ate something else</button></div>`)}</section>`}).join('')}
  <section class="stack"><h2>Suggested servings today</h2><p class="mut">Food exchange system. Plan total ${N(tot.k)} kcal, ${N(tot.p)} g protein, ${N(tot.b)} g fiber.</p><table><thead><tr><th>Group</th><th>Servings</th><th>One serving</th></tr></thead><tbody>${SERV.map(x=>`<tr><td><b>${x[1]}</b></td><td class="num">${N(Math.round(sv[x[0]]*2)/2,1)}</td><td class="sm">${x[2]}</td></tr>`).join('')}</tbody></table><p class="mut sm">Added sugar under ${N(T.sug)} g, saturated fat under ${N(T.sat)} g, and salt under 5 g a day.</p></section>`}
const weekFrom=()=>Array.from({length:7},(_,i)=>addD(today(),i));
function fWeek(){return`<p class="mut">Seven days from the food you have. Open a day to swap an item.</p><div class="grid" style="--c:310px">${weekFrom().map(d=>{const mp=mealPlan(d),t=addM(mp.meals.flatMap(m=>m.items.map(x=>mac(x.f,x.g))));return`<section class="pan n stack" style="--g:10px"><div class="row sp"><h3>${fd(d,{weekday:'long',day:'numeric',month:'short'})}</h3><button class="btn o" data-a="openDay" data-v="${d}">Open</button></div>${mp.meals.map(m=>`<div><b>${m.n}</b><div class="sm">${m.items.map(x=>esc(x.f.n)+' '+N(x.g)+' g').join(', ')}</div></div>`).join('')}<p class="sm mut">${N(t.k)} kcal, ${N(t.p)} g protein</p></section>`}).join('')}</div>`}
function pantryHTML(p){const g=['pr','da','st','lg','vg','fr','ft','cu'];return g.map(k=>{const l=k==='cu'?(S.custom||[]):FOODS.filter(f=>f.g===k);if(!l.length)return'';return`<div class="stack" style="--g:8px"><h3>${GROUPS[k]}</h3><div class="chips">${l.map(f=>{const no=!foodOk(f,p);return`<button type="button" class="chip" data-a="pan" data-v="${f.id}" aria-pressed="${!no&&p.pantry.includes(f.id)}" ${no?'disabled style="opacity:.4"':''}>${esc(f.n)}</button>`}).join('')}</div></div>`}).join('')}
function fPantry(p){return`<p>Choose what you have at home and we build meals from it in grams. Items you excluded appear faded.</p><div class="row"><button class="btn o" data-a="custom">${ic('plus')} Add an item from its label</button></div>${pantryHTML(p)}<p class="mut sm">Values are per 100 g from reference tables for cooked foods unless marked dry, and are approximate. The label on your product is more accurate, so add it as your own item.</p>`}
function shopList(){const m={};weekFrom().forEach(d=>mealPlan(d).meals.forEach(q=>q.items.forEach(x=>{(m[x.f.id]??={f:x.f,g:0}).g+=x.g})));return Object.values(m)}
function fShop(){const l=shopList(),got=S.got||[];return`<p class="mut">Amounts for the next seven days in ready-to-eat weight. Rice and pasta weigh about a third of that before cooking, and meat loses about a quarter of its weight when cooked.</p><button class="btn o" data-a="copyShop">Copy the list</button>${Object.keys(GROUPS).map(k=>{const a=l.filter(x=>x.f.g===k);return a.length?`<div><h3>${GROUPS[k]}</h3>${a.map(x=>`<label class="fd"><span><input type="checkbox" data-a="got" data-v="${x.f.id}" ${got.includes(x.f.id)?'checked':''} style="width:22px;height:22px;vertical-align:middle;margin-inline-end:10px">${esc(x.f.n)}</span><b class="num">${x.g>=1000?N(x.g/1000,1)+' kg':N(x.g)+' g'}${x.f.ug?` <span class="mut sm">≈ ${N(Math.ceil(x.g/x.f.ug))} ${x.f.u}</span>`:''}</b></label>`).join('')}</div>`:''}).join('')}`}

 
function vMove(){const p=P(),dt=V.date,d=D[dt]||{},ss=sess(dt),L=isStr(ss.t)?session(p,ss.t,dt,S.swaps||{}):[],z=zones(p),wk=buildWeek(p),ws=addD(today(),-toD(today()).getDay()),wd=Array.from({length:7},(_,i)=>addD(ws,i)),aer=sum(wd.map(x=>aerMin(D[x]))),str=wd.filter(x=>D[x]?.wo?.done&&isStr(D[x].se?.t||'')||(D[x]?.act||[]).some(a=>/^res/.test(a.id))).length;
  const zr=a=>`${N(a[0])} to ${N(a[1])} beats`;
  const body=L.length?`<p>Start with five minutes of walking or light movement, and leave 2 to 3 reps in reserve in each set. When you reach the top of the rep range in every set, add a little weight.${L[0].deload?' <b>This is a planned lighter week so your muscles recover.</b>':''}</p>${L.map((x,k)=>{const st=d.wo?.sets?.[x.ex.id]||[];return`<div class="ex"><div class="row sp" style="flex-wrap:nowrap"><div><h3>${x.ex.n}</h3><span class="sm mut">${x.ex.mu}, ${N(x.sets)} sets × <bdi>${dig(x.reps)}</bdi>, rest ${N(x.rest)} sec</span></div><button class="ib" data-a="swapE" data-v="${x.key}" aria-label="Swap ${x.ex.n}">${ic('swap')}</button></div>${figPair(x.ex,k,exF(dt,x),dt<=today())}<p>${x.ex.how}</p><div class="sets">${Array.from({length:x.sets},(_,i)=>`<span class="set">${x.ex.eq==='b'?'':`<input inputmode="decimal" data-set="${x.ex.id},${i},0" value="${st[i]?.[0]??''}" placeholder="kg" aria-label="Weight for set ${i+1}">×`}<input inputmode="numeric" data-set="${x.ex.id},${i},1" value="${st[i]?.[1]??''}" placeholder="${x.hold?'s':'reps'}" aria-label="Reps for set ${i+1}"></span>`).join('')}</div></div>`}).join('')}`
   :ss.t==='int'?`<p>Warm up for 5 minutes, then 8 rounds: one minute hard (${zr(z.vig)} per minute) and a minute and a half easy, then cool down for 5 minutes. Choose incline walking or cycling if your knee hurts.</p>`
   :`<p>${ss.t==='walk'?'Light to moderate walking, which you can split into 10-minute blocks.':'Brisk walking, cycling or swimming.'} The right effort: you can talk but not sing, or ${zr(z.mod)} per minute.</p>`;
  const sub=held()?V.move==='log'?'log':'lib':V.move||'day',tabs=`<div class="seg">${[...(held()?[]:[['day','Today’s workout'],['week','Week']]),['lib','Exercise library'],['log','Log']].map(t=>`<button data-a="mtab" data-v="${t[0]}" aria-pressed="${sub===t[0]}">${t[1]}</button>`).join('')}</div>`;
  if(sub==='lib')return`<div class="wrap sec stack" style="--g:20px"><h1>Exercise</h1>${tabs}${libHTML(p)}</div>`;
  if(sub==='log')return`<div class="wrap sec stack" style="--g:20px"><h1>Exercise</h1>${tabs}${logHTML()}</div>`;
  const weekly=`<section class="stack"><h2>Your week against the WHO recommendation</h2><div class="grid"><div class="pan m">${mbar('Moderate cardio minutes',aer,150,'var(--m)','min')}<p class="sm">A vigorous minute counts as two.</p></div><div class="pan m">${mbar('Muscle-strengthening days',str,2,'var(--m)','days')}<p class="sm">At least two days for the major muscles.</p></div></div></section>
  <section class="stack"><div class="row sp"><h2>Your weekly sports</h2><button class="btn a" data-a="sport">${ic('plus')} Add sport</button></div>${(p.sports||[]).map(x=>`<div class="fd"><span><b>${ic(AIC(x.id))} ${esc(x.n)}</b> <span class="mut sm">Every ${DOW[x.day]}, ${N(x.min)} min${x.at?', '+T12(x.at):''}</span></span><button class="ib" data-a="spDel" data-v="${x.k}" aria-label="Delete ${esc(x.n)}">${ic('x')}</button></div>`).join('')||'<p class="mut">No recurring sport yet.</p>'}</section>
  <section class="stack"><h2>Weekly schedule</h2><table><tbody>${wk.map((s,i)=>`<tr ${i===toD(dt).getDay()?'style="background:var(--mt)"':''}><td><b>${DOW[i]}</b></td><td>${ttl(s)}${s.t!=='walk'&&s.sn?' + '+esc(s.sn):''}</td><td class="num">${N(s.min+s.walk+s.sm)} min</td></tr>`).join('')}</tbody></table></section>`;if(sub==='week')return`<div class="wrap sec stack" style="--g:20px"><h1>Exercise</h1>${tabs}${weekly}</div>`;
  return`<div class="wrap sec stack" style="--g:20px"><div class="row sp"><h1>Exercise</h1>${dnav(6)}</div>${tabs}
  <div class="pan m row sp"><div><h2>${esc(ttl(ss))}</h2>${L.length?`<p class="sm">Focus: ${FOCN[focOf(p)]} <button class="lnk" data-a="editP" data-v="3">Change</button></p>`:''}<p>${N(ss.min+(ss.t==='walk'?ss.sm||0:0))} min${ss.walk?`, plus walking ${N(ss.walk)} min`:''}</p></div>${dt>today()?'':`<div class="row">${d.wo?.done?'':`<button class="btn a" style="font-size:18px;min-height:54px" data-a="play">${ic('play')} ${L.some(x=>exN(dt,x.ex.id))?'Resume workout':'Start workout'}</button>`}<button class="btn o" data-a="woDone">${ic('check')} ${d.wo?.done?'Done. Undo?':'Mark as done'}</button>${ss.t!=='lite'&&!d.wo?.done&&ss.t!=='walk'?'<button class="btn o" data-a="ovr" data-v="lite">Short, 15 min</button>':''}${d.ov?'<button class="btn o" data-a="ovr" data-v="">Restore the original schedule</button>':''}</div>`}</div>
  ${isStr(ss.t)?`<section class="stack" style="--g:10px"><h3>Where do you train?</h3><div class="chips">${[['home','Home','Bodyweight'],['db','Home with dumbbells',''],['gym','Gym','Machines and weights']].map(x=>`<button class="chip" data-a="place" data-v="${x[0]}" aria-pressed="${p.place===x[0]}">${x[1]}${x[2]?`<small>${x[2]}</small>`:''}</button>`).join('')}</div></section>`:''}
  ${L.length?(v=>`<div class="pan n"><div class="row sp"><b>Session progress</b><b class="num">${N(v)}%</b></div><div class="bar" style="--c1:var(--m);height:14px"><i style="width:${v}%"></i></div></div>`)(d.wo?.done&&!d.wo.ex?100:avg(L.map(x=>exF(dt,x)?1:exN(dt,x.ex.id)/x.sets))*100):''}
  <section>${isStr(ss.t)?'':`<div style="max-width:340px;margin:0 auto 14px">${pic('img/a-'+(ss.t==='walk'?'walking':'running')+'.webp','Cardio')}</div>`}${body}</section>
  <section class="stack"><div class="row sp"><h2>${ic('ball')} Sports</h2><button class="btn o" data-a="addAct">Log a past activity</button></div>${dt===today()?`<div class="spg">${(p.sex==='f'?[['walk','Walk'],['swim','Swim'],['pil','Pilates'],['dance','Dance'],['padel','Padel'],['run','Run']]:[['walk','Walk'],['run','Run'],['swim','Swim'],['foot','Football'],['padel','Padel'],['bike','Bike']]).map(x=>`<button class="spb" data-a="spGo" data-v="${x[0]}">${ic(AIC(x[0]))}<b>${x[1]}</b></button>`).join('')}</div><button class="btn a xl" data-a="sport">${ic('play')} Choose a sport and start the timer</button>`:''}${(buildWeek(p)[toD(dt).getDay()].sp||[]).map((x,i)=>{const done=(d.act||[]).some(a=>a.sp===x.k);return`<div class="pan m row sp"><div><b>${ic(AIC(x.id))} ${esc(x.n)}</b><div class="sm">Scheduled today, ${N(x.min)} min</div></div>${done?`<span class="row" style="color:var(--good)">${ic('check')} Logged</span>`:dt>today()?'':`<div class="row">${dt===today()?`<button class="btn a" data-a="spSch" data-v="${x.k}">${ic('play')} Start</button>`:''}<button class="btn o" data-a="spDone" data-v="${x.k}">I played it</button></div>`}</div>`}).join('')}${(d.act||[]).map((a,i)=>`<div class="fd"><span><b>${ic(AIC(a.id))} ${esc(a.n)}</b> <br><span class="mut sm">${actSub(a)}</span></span>${rtSvg(a.rt)}<button class="ib" data-a="delAct" data-v="${i}" aria-label="Delete">${ic('x')}</button></div>`).join('')||'<p class="mut">Calories shown are net, above what your body burns at rest.</p>'}<div class="row sp"><div class="grow"><b>${ic('shoe')} GPS route for walking and running</b><p class="sm mut">Record your route with a running app or watch, export it as a GPX file, then add it here to get distance, pace and climb.</p></div><label class="btn o">Import GPX<input type="file" id="gpx" accept=".gpx,application/gpx+xml,text/xml" style="position:absolute;opacity:0;width:1px;height:1px"></label></div></section>
  
  <p class="mut sm">Stop and seek medical care at once for chest pain, severe shortness of breath or fainting. If you have a chronic disease or a long break from exercise, see your doctor before starting.</p></div>`}

const PTI={sq:['Breathe out as you stand and in as you lower','Heels lifting or knees caving inward'],hi:['Breathe out as you lift your hips or stand','Arching the lower back instead of moving the hips'],lu:['Breathe out as you push up','A short step that pushes the knee far past the foot'],ph:['Breathe out as you push and in as you approach','Hips sagging or elbows flaring at 90 degrees'],pv:['Breathe out as you lift','Arching the back to help the lift'],lh:['Breathe out as you pull','Shrugging the shoulders toward the ears'],lv:['Breathe out as you pull','Swinging and using momentum'],co:['Breathe steadily and do not hold your breath','Hips rising above or dropping below the body line'],ar:['Breathe out on the effort','Moving the elbow or shoulder with the weight'],ca:['Breathe out as you rise','Dropping quickly without control']};
const PTN={sq:'Squats',hi:'Hamstrings and glutes',lu:'Single-leg',ph:'Chest',pv:'Shoulders',lh:'Back: rows',lv:'Back: vertical pulls',co:'Core',ar:'Arms',ca:'Calf'},EQN={b:'Bodyweight',d:'Dumbbell',g:'Gym'};
const figPair=(e,k,done,can)=>`<button class="figs" data-a="exInfo" data-v="${e.id}" aria-label="Details ${e.n}">${figs2(e.id,e.n)}</button><div class="row">${can?`<button class="btn ${done?'o':'a'}" data-a="play" data-v="${k}">${ic(done?'check':'play')} ${done?'Done, repeat it':'Start this exercise'}</button>`:''}<button class="btn o" data-a="exInfo" data-v="${e.id}">Movement and muscles</button></div>`;
function libHTML(p){const eq={home:['b'],db:['b','d'],gym:['b','d','g']}[p.place],q=V.libE??{home:'b',db:'b',gym:'g'}[p.place],l=EX.filter(e=>(!V.libG||e.pt===V.libG)&&(!q||e.eq===q));return`<div class="chips">${[['b','Home exercises','No equipment','home'],['d','Dumbbell exercises','At home or the gym','move'],['g','Gym machines','Machines and weights','scale'],['','All exercises','','']].map(x=>`<button class="chip" data-a="libe" data-v="${x[0]}" aria-pressed="${q===x[0]}">${x[1]} (${N(EX.filter(e=>!x[0]||e.eq===x[0]).length)})${x[2]?`<small>${x[2]}</small>`:''}</button>`).join('')}</div>${frTop(q)}<div class="seg"><button data-a="libg" data-v="" aria-pressed="${!V.libG}">All</button>${Object.entries(PTN).map(x=>`<button data-a="libg" data-v="${x[0]}" aria-pressed="${V.libG===x[0]}">${x[1]}</button>`).join('')}</div><p class="mut">${N(l.length)} exercises. Tap any exercise to see its movement, muscles and method.</p><div class="lib">${l.map(e=>`<div class="lc"><button data-a="exInfo" data-v="${e.id}">${pic(src(e.id,1),e.n)}<b>${e.n}</b><span class="sm mut" style="padding:0 4px">${EQN[e.eq]}${eq.includes(e.eq)?'':', outside your equipment'}${[...e.av].some(x=>(p.inj||[]).includes(x))?', not suitable for you':''}</span></button>${frBtn(e.id)}</div>`).join('')}</div><p class="sm mut"><a href="https://repdb.co" target="_blank" rel="noopener">Exercise data by RepDB (repdb.co)</a></p>`}
 
function vSleep(){const p=P(),dt=V.date,d=D[dt]||{},s=sleepPlan(p,dt),xs=Array.from({length:14},(_,i)=>addD(dt,i-13)),v=xs.map(x=>slp(D[x])/60||null),l7=xs.slice(7).map(x=>slp(D[x])).filter(Boolean),debt=sum(l7.map(m=>Math.max(0,p.sleepH*60-m))),beds=xs.map(x=>D[x]?.sl?.bed).filter(Boolean).map(b=>{const m=hm(b);return m<720?m+1440:m}),mb=avg(beds),sd=beds.length>2?Math.sqrt(avg(beds.map(b=>(b-mb)**2))):null;
  return`<div class="wrap sec stack" style="--g:20px"><div class="row sp"><h1>Sleep</h1>${dnav()}</div>
  <div class="pan" style="background:light-dark(#43349f,#2f2470);color:#fff">${dial(dt,1)}<p style="text-align:center">Your goal ${N(p.sleepH,1)} hours, plus 15 minutes to fall asleep.</p></div>
  <div class="row sp pan n"><div><h3>Previous night</h3><p>${slp(d)?`${dur(slp(d))}, from ${T12(d.sl.bed)} to ${T12(d.sl.wake)}${d.sl.q?`, quality ${N(d.sl.q)} out of 5`:''}`:'You have not logged it yet.'}</p></div><button class="btn" data-a="logSleep">${slp(d)?'Edit':'Log your sleep'}</button></div>
  <section class="stack"><h2>Last 14 nights</h2>${chart({type:'bar',x:xs,lab:xs.map(short),full:xs.map(x=>fd(x)),series:[{n:'Sleep',v,c:'var(--s)'}],ref:p.sleepH,dp:1,u:'hours',name:'Hours of sleep'})}<p class="sm mut">The dashed line is your goal.</p>
  <div class="grid" style="--c:220px"><div class="pan s"><p>Sleep shortfall over 7 days</p><p class="big">${l7.length?dur(debt):'—'}</p></div><div class="pan s"><p>Bedtime variation</p><p class="big">${sd==null?'—':'± '+dur(sd)}</p><p class="sm">${sd==null?'Needs 3 logged nights.':sd>60?'Try to keep it within an hour.':'Your bedtime is regular.'}</p></div></div></section>
  <section class="stack"><h2>Prepare for tonight</h2><ol class="tl">${[[s.caf,'Stop caffeine',`${N(p.cafH||6)} hours or more before bed`],[s.meal,'Finish dinner',p.ramadan?'In Ramadan, keep the meal after Taraweeh light':'A heavy late meal disturbs sleep'],[s.screen,'Turn off screens and dim the lights','A dark, quiet and slightly cool room'],[s.bed,'Go to bed','If you are not asleep in about 20 minutes, get up for something quiet and then return']].map(x=>`<li style="--c1:var(--s)"><time>${T12(x[0])}</time><i>${ic('sleep')}</i><div><b>${x[1]}</b><div class="sm mut">${x[2]}</div></div><span></span></li>`).join('')}</ol><p class="mut sm">Loud snoring with pauses in breathing, strong daytime sleepiness despite enough sleep, or insomnia over three months are reasons to see a doctor.</p></section></div>`}

 
const KINDS=[['day','Day'],['week','Week'],['month','Month'],['year','Year']];
function period(k,a){const d=toD(a);let s,e;
  if(k==='day')s=e=a;else if(k==='week'){s=addD(a,-d.getDay());e=addD(s,6)}
  else if(k==='month'){s=iso(new Date(d.getFullYear(),d.getMonth(),1,12));e=iso(new Date(d.getFullYear(),d.getMonth()+1,0,12))}
  else{s=d.getFullYear()+'-01-01';e=d.getFullYear()+'-12-31'}
  const days=[];for(let x=s;x<=e;x=addD(x,1))days.push(x);
  const n=k==='day'?fd(s):k==='week'?`${short(s)} to ${short(e)}`:k==='month'?fd(s,{month:'long',year:'numeric'}):fd(s,{year:'numeric'});
  return{k,s,e,days,n}}
const shift=(k,a,n)=>{if(k==='day')return addD(a,n);if(k==='week')return addD(a,7*n);const d=toD(a);return iso(k==='month'?new Date(d.getFullYear(),d.getMonth()+n,1,12):new Date(d.getFullYear()+n,0,1,12))};
function stats(days){const t=today(),r={k:[],kt:[],p:[],pt:[],b:[],s:[],w:[],wt:[],ac:0,aer:0,wo:0,wp:0,out:0,sc:[],n:0,log:0,ok:0};
  for(const x of days){if(x>t||x<P().start0&&!D[x])continue;const d=D[x];r.n++;const ss=sess(x);if(ss.t!=='walk'&&(x<t||d?.wo?.done))r.wp++;if(!d)continue;
    const e=eaten(d),T=TT(x);if(e.k&&(x<t||days.length===1)){r.k.push(e.k);r.kt.push(T.k);r.p.push(e.p);r.pt.push(T.p);r.b.push(e.b);r.log++;if(Math.abs(e.k/T.k-1)<=.1)r.ok++}
    if(slp(d))r.s.push(slp(d)/60);if(d.w)r.w.push({d:x,w:d.w});if(d.water){r.wt.push(d.water)}
    if(d.wo?.done&&ss.t!=='walk')r.wo++;r.ac+=aMin(d);r.aer+=aerMin(d);r.out+=kOut(d);if(hasData(d)&&(x<t||days.length===1))r.sc.push(score(x).v)}
  const all=Object.keys(D).filter(d=>D[d]?.w).sort().map(d=>({d,w:D[d].w})),tr=trend(all),at=x=>tr.filter(o=>o.d<=x).at(-1)?.w;
  const a=tr.filter(o=>o.d<days[0]).at(-1)?.w??tr.find(o=>o.d>=days[0]&&o.d<=days.at(-1))?.w,b=r.w.length?at(days.at(-1)):null;r.dw=a!=null&&b!=null?b-a:null;r.wEnd=b;r.tr=tr;return r}
const delta=(a,b,u,dp=0)=>a==null||b==null?'':`<p class="sm">${Math.abs(a-b)<10**-dp/2?'Same as the previous period':`${a>b?'higher':'lower'} than the previous period by  ${N(Math.abs(a-b),dp)} ${u}`}</p>`;
function series(pr){
  const t=today();
  if(pr.k==='year'){const y=pr.s.slice(0,4),ms=Array.from({length:12},(_,i)=>period('month',`${y}-${pad(i+1)}-01`)),st=ms.map(m=>m.s>t?null:stats(m.days));
    return{x:ms.map(m=>m.s),lab:ms.map(m=>fd(m.s,{month:'short'})),full:ms.map(m=>m.n),k:st.map(s=>s&&avg(s.k)),p:st.map(s=>s&&avg(s.p)),s:st.map(s=>s&&avg(s.s)),a:st.map(s=>s&&(s.ac||null)),st,ms}}
  const x=pr.days;return{x,lab:x.map(d=>pr.k==='week'?fd(d,{weekday:'short'}):dig(+d.slice(8))),full:x.map(d=>fd(d)),k:x.map(d=>eaten(D[d]||{}).k||null),p:x.map(d=>eaten(D[d]||{}).p||null),s:x.map(d=>slp(D[d])/60||null),a:x.map(d=>aMin(D[d])||null)}}
function wSeries(pr,r){let x=pr.days.filter(d=>d<=today());if(pr.k==='week'||pr.k==='day')x=Array.from({length:28},(_,i)=>addD(pr.e>today()?today():pr.e,i-27));const tm=Object.fromEntries(r.tr.map(o=>[o.d,o.w])),traj=diag().traj;
  return{x,lab:x.map(short),full:x.map(d=>fd(d)),raw:x.map(d=>D[d]?.w||null),tr:x.map(d=>tm[d]??null),pl:traj.length>1?x.map(d=>d>=P().start?plannedAt(traj,d):null):x.map(()=>null)}}
function vProg(){const k=V.kind,pr=period(k,V.anchor),r=stats(pr.days),pv=stats(period(k,shift(k,pr.s,-1)).days),q=series(pr),ws=wSeries(pr,r),T=TT(today()),p=P(),bf=bodyFat(p),has=r.tr.length||r.log||r.s.length||r.ac;
  const sc=avg(r.sc),psc=avg(pv.sc),hasPl=ws.pl.some(v=>v!=null);
  const m0=Object.keys(D).filter(d=>D[d]?.meas).sort(),cols=[['waist','Waist'],['hip','Hip'],['chest','Chest']];
  return`<div class="wrap sec stack" style="--g:22px"><div class="row sp"><h1>Progress</h1><a class="btn o" href="#reports">${ic('rep')} Printable report</a></div>
  <div class="seg">${KINDS.map(x=>`<button data-a="kind" data-v="${x[0]}" aria-pressed="${k===x[0]}">${x[1]}</button>`).join('')}</div>
  <div class="row"><button class="ib" data-a="pshift" data-v="-1" aria-label="Previous">${ic('pv')}</button><h2>${pr.n}</h2><button class="ib" data-a="pshift" data-v="1" aria-label="Next" ${pr.e>=today()?'disabled style="opacity:.3"':''}>${ic('nx')}</button></div>
  <div class="grid" style="--c:200px">
   <div class="pan w"><p>${ic('scale')} Weight change</p><p class="big">${r.dw==null?'—':(r.dw>=.05?'+':'')+N(r.dw,1)} <span class="sm">kg</span></p><p class="sm">Trend ${N(r.wEnd??wNow(),1)} kg</p></div>
   <div class="pan f"><p>${ic('food')} Average calories</p><p class="big">${N(avg(r.k))}</p>${delta(avg(r.k),avg(pv.k),'kcal')}<p class="sm">within goal ${N(r.ok)} of ${N(r.log)} days logged</p></div>
   <div class="pan m"><p>${ic('move')} Workouts done</p><p class="big">${N(r.wo)} <span class="sm">of ${N(r.wp)}</span></p><p class="sm">${N(r.ac)} minutes of activity</p></div>
   <div class="pan s"><p>${ic('sleep')} Average sleep</p><p class="big">${r.s.length?dur(avg(r.s)*60):'—'}</p>${delta(avg(r.s),avg(pv.s),'hours',1)}</div></div>
  ${sc!=null?`<div class="pan n row sp"><div><h3>Average score ${N(sc)}%</h3>${delta(sc,psc,'points')}</div><button class="btn o" data-a="scoreInfo">How is it calculated?</button></div>`:''}
  ${k==='day'?`<div class="pan n">${scoreHTML(pr.s)}</div>`:''}
  <section class="stack"><h2>Weight against plan</h2>${chart({type:'line',h:260,x:ws.x,lab:ws.lab,full:ws.full,series:[...(hasPl?[{n:'Plan',v:ws.pl,c:'var(--mut)',dash:1}]:[]),{n:'Measurement',v:ws.raw,c:'var(--w)',dots:1},{n:'Trend',v:ws.tr,c:'var(--w)',join:1}],dp:1,u:'kg',name:'Weight',empty:'Log your weight on different days to show the trend.'})}${leg([['var(--w)','Trend, with dots for daily weigh-ins'],...(hasPl?[['var(--mut)','Planned path']]:[])])}</section>
  ${k==='day'?'':`<div class="grid" style="--c:min(100%,420px)"><section class="stack"><h2>Calories${k==='year'?' (monthly average)':''}</h2>${chart({type:'bar',x:q.x,lab:q.lab,full:q.full,series:[{n:'Calories',v:q.k,c:'var(--f)'}],ref:T.k,u:'kcal',name:'Calories'})}</section><section class="stack"><h2>Protein${k==='year'?' (monthly average)':''}</h2>${chart({type:'bar',x:q.x,lab:q.lab,full:q.full,series:[{n:'Protein',v:q.p,c:'var(--w)'}],ref:T.p,u:'g',name:'Protein'})}</section><section class="stack"><h2>Sleep${k==='year'?' (monthly average)':''}</h2>${chart({type:'bar',x:q.x,lab:q.lab,full:q.full,series:[{n:'Sleep',v:q.s,c:'var(--s)'}],ref:p.sleepH,dp:1,u:'hours',name:'Sleep'})}</section><section class="stack"><h2>Activity minutes${k==='year'?' (monthly total)':''}</h2>${chart({type:'bar',x:q.x,lab:q.lab,full:q.full,series:[{n:'Activity',v:q.a,c:'var(--m)'}],u:'min',name:'Activity minutes'})}</section></div><p class="sm mut">The dashed line is your current goal.</p>`}
  ${k==='year'?`<section class="stack"><h2>Your consistency across the year</h2><div class="scroll">${heat(pr)}</div><p class="sm mut">Each square is a day, and darker means a higher score.</p></section>`:''}
  ${trendHTML()}${awardHTML()}
  <section class="stack"><div class="row sp"><h2>Body measurements</h2><button class="btn" data-a="meas">Log measurements</button></div>
  <div class="grid" style="--c:200px"><div class="pan w"><p>Body mass index</p><p class="big">${N(bmi(wNow(),p.h),1)}</p><p class="sm">${bmiT(bmi(wNow(),p.h))}</p></div><div class="pan w"><p>Waist to height</p><p class="big">${p.meas?.waist?N(p.meas.waist/p.h,2):'—'}</p><p class="sm">Best kept under 0.5</p></div><div class="pan w"><p>Body fat ${p.bf?'':'Estimated'}</p><p class="big">${bf?N(bf,1)+'%':'—'}</p><p class="sm">${bf?(p.bf?'As you entered it':'with an error of about ±3.5 points'):'Enter waist and neck'+(p.sex==='f'?' and hip':'')}</p></div></div>
  ${m0.length?`<div class="scroll"><table><thead><tr><th>Date</th>${cols.map(c=>`<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${m0.slice(-8).reverse().map(d=>`<tr><td>${short(d)}</td>${cols.map(c=>`<td class="num">${D[d].meas[c[0]]?N(D[d].meas[c[0]],1):'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}</section></div>`}
const bmiT=b=>b<18.5?'Below range (under 18.5)':b<25?'Within range (18.5 to 24.9)':b<30?'Overweight (25 to 29.9)':'Obese (30 or more)';
function heat(pr){const off=toD(pr.s).getDay();return`<div class="heat">${'<i style="opacity:0"></i>'.repeat(off)}${pr.days.map(d=>{const x=D[d],v=hasData(x)&&d<=today()?score(d).v:null;return`<i ${v==null?'':`title="${short(d)}: ${v}%" style="background:color-mix(in srgb,var(--w) ${Math.round(15+v*.85)}%,var(--bg))"`}></i>`}).join('')}</div>`}
function scoreHTML(dt){const s=score(dt);return`<div class="stack" style="--g:12px"><h3>Score ${N(s.v)}%</h3>${s.parts.map(x=>`<div><div class="row sp"><span>${x.n} <span class="mut sm">${dig(x.txt)}</span></span><b class="num">${N(x.v*x.w,0)} / ${N(x.w)}</b></div><div class="bar" style="--c1:var(--w)"><i style="width:${x.v*100}%"></i></div></div>`).join('')}<p class="sm mut">The score is a motivation tool designed by the platform, not a medical measure. Anything you do not log counts as zero.</p></div>`}

 
function vPlan(){const p=P(),dg=diag(),T=TT(today()),g=GOALS[p.goal],tj=dg.traj,end=tj.length>1&&tj.at(-1).w===p.target?tj.at(-1).d:null,o=obs(),base=T.bmr,lifeK=Math.round(T.bmr*(p.life-1)),ad=T.tdee-T.pred;
  const steps=[['Basal metabolism',base,'Burned by your body at complete rest'],['Your lifestyle',lifeK,`Factor ${N(p.life,1)}: ${LIFE.find(l=>l[0]===p.life)?.[1]||''}`],['Your scheduled exercise',T.exK,'Net daily average'],...(Math.abs(T.pred-T.mif)>3?[[p.need==='eer'?'2023 equation':'Balance with the 2023 equation',T.pred-T.mif,p.need==='eer'?'You chose its estimate alone':'We take the midpoint of both estimates']]:[]),...(Math.abs(ad)>5?[['Adjustment from your log',ad,'Based on your actual weight and food']]:[]),[T.dir<0?'Goal deficit':T.dir>0?'Goal surplus':'Goal: maintain',T.k-T.tdee,g.n]];
  const xs=tj.map(x=>x.d);
  return`<div class="wrap sec stack" style="--g:24px"><div class="row sp"><div><h1>${g.n}</h1><p class="mut">${g.d}</p></div><button class="btn o" data-a="editP" data-v="1">Change goal</button></div>
  ${T.notes.map(n=>`<div class="alert">${dig(n.replace(/\d{4}-\d\d-\d\d/g,d=>fd(d,{day:'numeric',month:'long'})))}</div>`).join('')}
  <section class="pan ${dg.st==='late'||dg.st==='drift'?'m':'w'} stack"><h2>${STX[dg.st][0]}</h2><p>${dig(STX[dg.st][1])} ${['ok','late','fast'].includes(dg.st)&&GOALS[p.goal].dir?`Your weight trend is ${N(dg.now,1)} kg, planned for today ${N(dg.plan,1)} kg.`:''}</p>${dg.why.length?`<div><h3>What appears in the last ${N(dg.ad.n)} days</h3><ul style="margin:6px 0 0;padding-inline-start:20px">${dg.why.map(w=>`<li>${dig(esc(w[1]))}</li>`).join('')}</ul></div>`:''}</section>
  ${dg.why.some(w=>w[0]==='low')?'<div class="alert"><b>Eating very little is not a faster way.</b> Return to your calculated calorie goal, and see a specialist if that is hard for you.</div>':''}
  ${dg.alt.length?`<section class="stack"><h2>Alternative plans</h2><p class="mut">Each option adjusts your goals at once, and you can undo it.</p><div class="grid">${[...dg.alt].sort((a,b)=>!!b.best-!!a.best).map(a=>`<div class="pan n stack" style="--g:8px">${a.best?'<b class="sm" style="color:var(--w)">Best for your situation</b>':''}<h3>${a.t}</h3><p>${dig(a.d.replace(/\d{4}-\d\d-\d\d/g,d=>fd(d,{day:'numeric',month:'long',year:'numeric'})))}</p><button class="btn ${a.best?'':'o'}" data-a="alt" data-v="${a.id}">Use this option</button></div>`).join('')}</div></section>`:''}
  ${tj.length>1?`<section class="stack"><h2>${end?`Expected to reach ${N(p.target,1)} kg on: ${fd(end,{day:'numeric',month:'long',year:'numeric'})}`:'Planned path'}</h2>${chart({type:'line',h:240,x:xs,lab:xs.map(d=>fd(d,{month:'short',year:'2-digit'})),full:xs.map(d=>fd(d,{day:'numeric',month:'long',year:'numeric'})),series:[{n:'Planned',v:tj.map(x=>x.w),c:'var(--w)',dash:1},{n:'Your trend',v:xs.map((d,i)=>{const z=dg.tr.filter(t=>t.d<=d&&diffD(t.d,d)<7).at(-1);return d<=today()&&z?z.w:null}),c:'var(--f)',join:1}],dp:1,u:'kg',name:'Weight path'})}${leg([['var(--w)','Planned'],['var(--f)','Your actual trend']])}<p class="sm mut">Expected pace now ${N(Math.abs(T.wkKg),2)} kg a week, or about ${N(Math.abs(T.wkKg)*30/7,1)} kg in 30 days. The calculation updates your needs as your weight changes, and it stays an estimate because bodies respond differently.</p></section>`:g.dir&&!T.notes.length?'<p class="alert">Set a goal weight under Change goal to show the path.</p>':''}
  <section class="stack"><h2>Where do ${N(T.k)} kcal come from?</h2><table><tbody>${steps.map(s=>`<tr><td><b>${s[0]}</b><div class="sm mut">${s[2]}</div></td><td class="num" style="text-align:end;white-space:nowrap">${s[1]>0&&s[0]!=='Basal metabolism'?'+':''}${N(s[1])}</td></tr>`).join('')}<tr><td><b>Your daily goal</b></td><td class="num" style="text-align:end">${N(T.k)}</td></tr></tbody></table>
  <div class="grid" style="--c:150px">${[['Protein',T.p,'g',`${N(T.gp,1)} g per kg`],['Carbs',T.c,'g',N(T.c*400/T.k)+'% of energy'],['Fat',T.f,'g',N(T.f*900/T.k)+'% of energy'],['Fiber',T.fib,'g','minimum'],['Drinks',T.water,'ml','Based on today’s exercise']].map(x=>`<div class="pan f"><p>${x[0]}</p><p class="big">${N(x[1])} <span class="sm">${x[2]}</span></p><p class="sm">${x[3]}</p></div>`).join('')}</div>${T.ref<wNow()-1&&T.gp>.8?'<p class="sm mut">Protein is based on an adjusted weight because your BMI is above 30.</p>':''}</section>
  <section class="stack"><h2>Two independent estimates of your general needs</h2><div class="grid" style="--c:200px"><div class="pan w"><p>Mifflin–St Jeor with your activity</p><p class="big">${N(T.mif)}</p></div><div class="pan w"><p>US National Academies 2023 equation</p><p class="big">${N(T.eer)}</p><p class="sm">Category “${PALN[palCat(T.pal)]}”, factor ${N(T.pal,2)}</p></div><div class="pan f"><p>Used to maintain your weight</p><p class="big">${N(T.tdee)}</p><p class="sm">${p.need?'As you chose in Settings':'Midpoint of both estimates'}</p></div></div><p class="sm mut">${Math.abs(T.mif-T.eer)/T.pred<.07?'The two estimates are close, which adds confidence in the number.':'The two estimates differ noticeably, so rely more on your actual log below.'} Any equation can be off by 10% or more for your body. The most accurate number is what your weight and food show after three weeks.</p></section>
  ${`<section class="stack"><h2>Your daily needs against the references</h2><div class="scroll"><table><thead><tr><th>Nutrient</th><th>Your goal</th><th>Reference</th></tr></thead><tbody>${[['Carbs',`${N(T.c)} g, ${N(T.c*400/T.k)}%`,'45 to 65%, at least 130 g'],['Protein',`${N(T.p)} g, ${N(T.p*400/T.k)}%`,'10 to 35%'],['Fat',`${N(T.f)} g, ${N(T.f*900/T.k)}%`,'20 to 35%'],['Saturated fat',`under ${N(T.sat)} g`,'Under 10%'],['Free sugar',`under ${N(T.sug)} g`,'Under 10%'],['Fiber',`${N(T.fib)} g or more`,'14 g per 1000 kcal'],['Sodium','under '+N(2000)+' mg','Salt under 5 g']].map(r=>`<tr><td><b>${r[0]}</b></td><td class="num">${dig(r[1])}</td><td class="sm">${dig(r[2])}</td></tr>`).join('')}</tbody></table></div>${T.c*4/T.k<.445?'<p class="sm mut">Your carbs are under 45% because your plan raises protein while cutting calories. They are above the minimum in grams.</p>':''}
  <h3>Vitamins and minerals for your age and sex</h3><table><tbody>${micros(p).map(r=>`<tr><td><b>${r[0]}</b><div class="sm mut">${r[3]}</div></td><td class="num" style="text-align:end;white-space:nowrap">${r[1]?N(r[1])+' '+r[2]:'—'}</td></tr>`).join('')}</tbody></table><p class="sm mut">These are reference amounts from all food, and the platform does not measure them daily. We do not recommend any supplement, so ask a specialist before taking one.</p></section>`}
  <section class="stack"><h2>Your actual needs from your log</h2>${o.ok?`<p>of ${N(o.food)} food days and ${N(o.w)} weigh-ins in the last three weeks suggest you need about <b class="num">${N(o.v)}</b> kcal, against <b class="num">${N(T.pred)}</b> from the equations.</p><p class="sm mut">If you forget to log some food the number will look lower than it is. When used, we take the midpoint of both numbers, within 15%.</p><button class="btn ${p.adaptive?'o':''}" data-a="adapt">${p.adaptive?'Go back to equations only':'Use the adjustment'}</button>`:`<p>Once you log 14 food days and 6 weigh-ins within three weeks, we compare the equation with your own body. You now have ${N(o.food)} and ${N(o.w)}.</p>`}</section>
  ${(S.log||[]).length?`<section class="stack"><h2>Plan change log</h2>${S.log.slice(-8).reverse().map((l,i)=>`<div class="fd"><span>${short(l.d)}: ${esc(l.t)}</span>${i===0&&l.prev?'<button class="btn o" data-a="undoAlt">Undo</button>':''}</div>`).join('')}</section>`:''}</div>`}

 
const opt=(k,v,l,s='',multi)=>{const cur=W[k],on=multi?(cur||[]).includes(v):cur===v;return`<button type="button" class="chip" data-a="w" data-k="${k}" data-v='${JSON.stringify(v)}' ${multi?'data-m="1"':''} aria-pressed="${on}">${l}${s?`<small>${s}</small>`:''}</button>`};
const inp=(k,l,o={})=>{const v=k.split('.').reduce((a,b)=>a?.[b],W);return`<label class="fl"><span>${l}</span><input id="w-${k.replace('.','-')}" data-w="${k}" ${o.time?'type="time"':o.text?'':'inputmode="decimal"'} ${o.text||o.time?'data-t="1"':''} value="${esc(v??'')}" placeholder="${o.ph||''}">${o.h?`<small>${o.h}</small>`:''}</label>`};
const fs=(l,h,s='')=>`<div class="stack" style="--g:8px"><h3>${l}</h3>${s?`<p class="sm mut">${s}</p>`:''}${h}</div>`;
let NP={a:'',b:''};const dg4=v=>{const x=String(v||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));return/^\d{4}$/.test(x)?x:null},same=n=>nrm(String(n||'').trim().replace(/\s+/g,' ')),taken=(n,me)=>people().some(([i,x])=>i!==me&&same(x.S.p.name)===same(n));
const isChr=()=>false,flagT=()=>'';
const SECT=[
 ['Your body',()=>`${inp('name','Name',{text:1,h:'A nickname is enough. You sign in with it and it appears on your reports'})}${W._new?`<div class="grid" style="--c:150px"><label class="fl"><span>PIN (4 digits)</span><input id="np1" data-np="a" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password" value="${esc(NP.a)}"></label><label class="fl"><span>Repeat the PIN</span><input id="np2" data-np="b" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password" value="${esc(NP.b)}"></label></div><p class="sm mut">You sign in with your name and PIN. Do not use your phone or ID number.</p>`:''}<div class="grid" style="--c:140px">${fs('Sex',`<div class="chips">${opt('sex','m','Male')}${opt('sex','f','Female')}</div>`)}${inp('age','Age in years')}</div><div class="grid" style="--c:140px">${inp('h','Height in centimeters')}${inp('w0','Current weight in kilograms')}</div>
  ${fs('Your movement outside exercise',`<div class="chips">${LIFE.map(l=>opt('life',l[0],l[1],l[2])).join('')}</div>`)}
  ${SCQ()}`],
 ['Your goal',()=>`<div class="chips">${Object.entries(GOALS).map(([k,g])=>opt('goal',k,g.n,g.d)).join('')}</div>${GOALS[W.goal].dir?`<div class="grid" style="--c:200px">${inp('target','Goal weight (kg)',{h:W.h>100?`Healthy range for your height is ${N(18.5*(W.h/100)**2,0)} to ${N(24.9*(W.h/100)**2,0)} kg`:''})}</div>${fs('Pace',`<div class="chips">${GOALS[W.goal].rates.filter((_,i)=>i<3||turboW()).map((r,i)=>opt('pace',i,['Calm','Balanced','Faster','Intensive for four weeks'][i],`${N(r,2)}% a week${num(W.w0)?`, about ${N(r*num(W.w0)/100,2)} kg`:''}`)).join('')}</div>`)}${W.goal==='loss'?`${inp('monthK','How many kilos do you want to lose in 30 days? (optional)')}<div id="mk">${feas()}</div>`:''}`:''}`],
 ['Your food',()=>`${fs('Number of meals',`<div class="chips">${[3,4,5].map(n=>opt('mealsN',n,N(n)+' meals',['No snacks','With one snack','With two snacks'][n-3])).join('')}${opt('ramadan',!W.ramadan,W.ramadan?'Ramadan mode is on':'Ramadan mode','Iftar, suhoor and a meal between them').replace('aria-pressed="false"',`aria-pressed="${!!W.ramadan}"`)}</div>`)}
  ${fs('Exclude what does not suit you',`<div class="chips">${EXCL.map(x=>opt('excl',x[0],x[1],'',1)).join('')}</div>`,'Based on your preference. This is not enough to manage a food allergy, so always read labels.')}
  ${fs('What you have',`<div class="stack">${pantryW()}</div>`,'We picked a common starting list, so adjust it as you like.')}`],
 ['Your exercise and sleep',()=>`${fs('Training days',`<div class="chips">${DOW.map((d,i)=>opt('days',i,d,'',1)).join('')}</div>`,'One to six days. Three spaced days is a good start.')}${fs('Place and equipment',`<div class="chips">${opt('place','home','Home','Bodyweight')}${opt('place','db','Home with dumbbells')}${opt('place','gym','Gym','Machines and weights')}</div>`)}${fs('Training focus',`<div class="chips">${['low','up','bal'].map(k=>`<button type="button" class="chip" data-a="w" data-k="foc" data-v='"${k}"' aria-pressed="${focOf(W)===k}">${FOCN[k]}</button>`).join('')}</div>`,'We picked a common start based on sex. Every option trains the whole body.')}${fs('Your level',`<div class="chips">${opt('level',1,'Beginner','Less than 6 months')}${opt('level',2,'Intermediate','6 months to 2 years')}${opt('level',3,'Advanced','More than 2 years')}</div>`)}${fs('Workout length',`<div class="chips">${[20,30,45,60].map(n=>opt('mins',n,N(n)+' min')).join('')}</div>`)}${fs('Movements you prefer to avoid',`<div class="chips">${opt('inj','k','Loading the knee','',1)}${opt('inj','b','Loading the lower back','',1)}${opt('inj','s','Raising the arm overhead','',1)}</div>`)}
  <div class="grid" style="--c:170px">${inp('trainT','Workout time',{time:1})}${inp('wake','Wake-up on work days',{time:1})}${inp('wakeWe','Wake-up on days off',{time:1,h:'A difference of an hour or less is better for your sleep'})}</div>${fs('Target sleep hours',`<div class="chips">${[7,7.5,8,8.5,9].map(n=>opt('sleepH',n,N(n,1)+' hours')).join('')}</div>`,num(W.age)>=65?'Recommended from age 65: 7 to 8 hours.':'Recommended for adults: 7 to 9 hours.')}`]];
const numW=()=>({...W,age:num(W.age),h:num(W.h),w0:num(W.w0),target:num(W.target)});
const turboW=()=>{const q=numW();return q.age&&q.h>100&&q.w0&&canTurbo(q,q.w0)};
function feas(){const k=num(W.monthK),q=numW();if(!(k>0)||!q.age||!(q.h>100)||!q.w0||noDeficit(W))return'';const tb=turboW(),best=targets({...q,pace:tb?3:2,turboUntil:null,adj:0,meas:{}},q.w0),can=-best.wkKg*30/7,need=k*7700/30,eat=best.tdee-need;
  if(k<=can+.15)return`<div class="pan w"><b>Possible goal.</b> The fastest plan we calculate for you reaches about ${N(can,1)} kg in 30 days. Choose the pace that suits you.</div>`;
  return`<div class="alert stack" style="--g:8px"><p><b>${N(k,1)} kg in a month is faster than the platform plans for.</b> It needs a deficit of about ${N(need)} kcal every day, and we do not offer harsh diets.</p><p><b>The fastest we plan for you: about ${N(can,1)} kg in 30 days.</b> If you need to lose faster, discuss it with a licensed specialist.</p></div>`}
const pantryW=()=>pantryHTML({pantry:W.pantry,excl:W.excl}).replaceAll('data-a="pan"','data-a="wpan"');
const DEF=()=>({name:'',sex:null,age:null,h:null,w0:null,meas:{},life:1.5,flags:[],goal:'loss',target:null,pace:1,mealsN:4,ramadan:false,excl:[],pantry:[...DEFAULT_PANTRY],days:[0,2,4],place:'home',level:1,mins:45,inj:[],trainT:'17:00',wake:'05:15',wakeWe:'06:15',weekend:[5,6],sleepH:7.5,cafH:6,adj:0,walk:0});
function check(i){const e=[];const a=num(W.age),h=num(W.h),w=num(W.w0),t=num(W.target),g=GOALS[W.goal];
  if(i===0){if(!String(W.name||'').trim())e.push('Enter a name.');else if(taken(W.name,pid))e.push('This name is used by another account. Add a surname or number.');if(W._new){const x=dg4(NP.a);if(!x)e.push('Enter a 4-digit PIN.');else if(x!==dg4(NP.b))e.push('The PINs do not match.')}if(!['m','f'].includes(W.sex))e.push('Choose male or female.');if(!W.scr0)e.push('Answer the safety question.');if(a==null)e.push('Enter your age.');else if(a<18)e.push('Accounts are for adults aged 18 and over. ');else if(a>100)e.push('Check the age.');if(!(h>=120&&h<=230))e.push('Enter a height between 120 and 230 cm.');if(!(w>=30&&w<=300))e.push('Enter a weight between 30 and 300 kg.');
    const f=num(W.bf);if(f!=null&&(f<3||f>65))e.push('Check the body fat.');const m=W.meas||{};if(num(m.waist)&&num(m.neck)&&num(m.waist)<=num(m.neck)+5)e.push('Check the waist and neck measurements.');const r=num(W.rhr);if(r!=null&&(r<30||r>110))e.push('Check the resting heart rate.')}
  if(i===1&&g.dir){if(t==null)e.push('Enter a goal weight.');else if(Math.sign(t-w)!==g.dir)e.push(g.dir<0?'The goal weight must be lower than your current weight.':'The goal weight must be higher than your current weight.');else if(g.dir<0&&bmi(t,h)<18.5)e.push(`This weight is below the healthy range for your height. The lowest goal we calculate is ${N(Math.ceil(18.5*(h/100)**2))} kg.`);
    if(g.dir<0&&noDeficit(W))e.push('We do not calculate a weight-loss plan with the condition you chose.')}
  if(i===3){if(!(W.days.length>=1&&W.days.length<=6))e.push('Choose one to six training days.');for(const k of['trainT','wake','wakeWe'])if(!/^\d\d:\d\d$/.test(W[k]||'')){e.push('Complete the three times.');break}}
  return e.map(dig)}
function norm(){for(const k of['age','h','w0','target'])W[k]=num(W[k]);W.age=Math.round(W.age);W.name=String(W.name||'').trim().slice(0,40);W.monthK=num(W.monthK);W.scr=W.scr0==='ok'?'ok':'q';delete W.scr0;delete W.cok;delete W.cw;W.flags=[];delete W.chr;delete W.chrT;if(W.pace===3&&!canTurbo(W,W.w0))W.pace=2;if(!(W.pace<GOALS[W.goal].rates.length))W.pace=1;const m={};for(const k in W.meas||{})if(num(W.meas[k]))m[k]=num(W.meas[k]);W.meas=m;if(!GOALS[W.goal].dir)W.target=null}
function vWelcome(){
  if(step===0||!W)return`<section class="login lanes"><div class="wrap"><div class="stack" style="--g:20px"><div class="brand" style="justify-self:start"><span data-l>${LOGO}</span><b class="wm"><i>F</i>itness <i>Z</i>one <i>T</i>rack</b></div><h1>Start at the line and we will map the rest of the track</h1><p style="font-size:18px">Enter your measurements, your goal and the food you have. You get meals in grams, illustrated exercises and sleep times, saved every time you return.</p><div class="row"><button class="btn a" data-a="newP">${ic('user')} Create your account</button><button class="btn o" style="color:#fff" data-a="demo">See an example</button></div>${lsOffer()}${WEB?`<label class="btn o" style="color:#fff;justify-self:start">I have a backup<input type="file" id="imp" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label>`:''}<p class="sm">For adults, for education and general fitness. Not a medical or treatment provider.</p></div><div class="runp">${EMB}</div></div></section>`;
  const i=step-1;return`<div class="wrap sec"><section class="stack" style="--g:22px;max-width:860px;margin:auto"><div><p class="mut">Step ${N(step)} of ${N(SECT.length)}</p><div class="bar" style="--c1:var(--f);margin-top:8px"><i style="width:${step/SECT.length*100}%"></i></div></div><h1>${SECT[i][0]}</h1>${SECT[i][1]()}<div id="werr" class="err" role="alert"></div><div class="row sp"><button class="btn o" data-a="wback">Back</button><button class="btn a" data-a="wnext">${step===SECT.length?'Calculate my plan':'Next'}</button></div></section></div>`}
const lsOffer=()=>{if(base!=='db')return'';const l=lsRead();return l&&!people().length?'<button class="btn o" style="color:#fff;justify-self:start" data-a="pullLocal">Recover the data saved in this browser</button>':''};
const lastN=()=>{try{return localStorage.getItem('fz-last')||''}catch{return''}};
const legacy=()=>people().find(([,x])=>!x.S.pin);
const qCard=()=>{const x=qNow();return`<div class="qd"><b>${x.q}</b><span>Today’s challenge: ${dig(x.c)}</span></div>`};
function vPick(){const l=people().filter(([,x])=>x.S.pin);if(!l.length){W=null;step=0;return vWelcome()}
  return`<section class="login lanes"><div class="wrap"><div class="stack" style="--g:18px"><div class="brand" style="justify-self:start"><span>${LOGO}</span><b class="wm"><i>F</i>itness <i>Z</i>one <i>T</i>rack</b></div>
  <form class="pp stack" style="display:grid;padding:20px;--g:14px" data-s="login"><h1 style="font-size:30px">Sign in</h1><label class="fl"><span>Name</span><input id="ln" autocomplete="off" maxlength="40" value="${esc(lastN())}" style="background:#f7f1f3;border-color:#d9cbd2;color:#1d1420"></label><label class="fl"><span>PIN</span><input id="lp" type="password" inputmode="numeric" maxlength="4" autocomplete="off" style="background:#f7f1f3;border-color:#d9cbd2;color:#1d1420"></label><div class="err" id="perr" role="alert" style="color:#b3261e"></div><div class="row"><button class="btn" style="background:#1d1420;color:#fff;flex:1">Sign in</button><button type="button" class="btn o" style="color:#1d1420;box-shadow:inset 0 0 0 1.5px #d9cbd2" data-a="pinLost">Forgot PIN</button></div>${bioBtn()}</form>
  <button class="pp add" data-a="newP"><span class="av" style="--c1:transparent">+</span><span><b>Create a new account</b></span></button>${WEB?`<label class="btn o" style="color:#fff;justify-self:start">I have a backup<input type="file" id="imp" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label>`:''}</div><div class="runp lg2">${EMB}</div></div></section>`}

 
function vPrefs(){const p=P(),sl=mealSlots(p),mt=mealTimes(p,today());return`<div class="wrap sec stack" style="--g:24px"><h1>Settings</h1><section class="pan n row sp"><div class="row">${avat(p.name,pid||"0")}<div><h3>${esc(p.name)||"Unnamed account"}</h3><span class="sm">${p.sex==="f"?"Female":"Male"}, ${N(p.age)} years</span><br><span class="sm mut" id="sav">${mode==="db"?"Saved in your account":mode==="local"?"Saved in this browser":"Demo"}</span></div></div><div class="row"><button class="btn o" data-a="account">Accounts</button><button class="btn o" data-a="pinSet">Change PIN</button></div></section>
  ${WEB?`<section class="stack"><h2>Language</h2><div class="chips"><button class="chip" ${EN?'data-a="lang"':''} aria-pressed="${!EN}">العربية</button><button class="chip" ${EN?'':'data-a="lang"'} aria-pressed="${EN}">English</button></div></section>`:''}
  ${themeHTML()}
  <section class="stack"><h2>Your data and plan</h2><div class="grid" style="--c:200px">${SECT.map((s,i)=>`<button class="btn o" data-a="editP" data-v="${i}">${s[0]}</button>`).join('')}</div></section>
  <section class="stack"><h2>Quick options</h2><div class="chips">${[['ramadan','Ramadan mode','Iftar and suhoor instead of the usual meals'],['hot','Hot weather','+400 ml a day'],['adaptive','Adjust from your log','When enough data is available']].map(x=>`<button class="chip" data-a="tog" data-v="${x[0]}" aria-pressed="${!!p[x[0]]}">${x[1]}<small>${dig(x[2])}</small></button>`).join('')}</div></section>
  <section class="stack"><h2>Meal times</h2><form data-s="times" class="stack"><div class="grid" style="--c:150px">${sl.map((m,i)=>`<label class="fl"><span>${m.n}</span><input type="time" id="mt${i}" value="${mt[i]}"></label>`).join('')}</div><div class="row"><button class="btn">Save times</button><button type="button" class="btn o" data-a="autoT">Calculate them from my sleep</button></div></form></section>
  <section class="stack"><h2>Calculating your daily needs</h2><div class="chips">${[['','Midpoint of both equations','Default'],['eer','2023 equation','US National Academies'],['mif','Metabolism with activity','Using the metabolism equation below']].map(x=>`<button class="chip" data-a="need" data-v="${x[0]}" aria-pressed="${(p.need||'')===x[0]}">${x[1]}<small>${dig(x[2])}</small></button>`).join('')}</div><h2>Calculating metabolism</h2><div class="chips"><button class="chip" data-a="eq" data-v="" aria-pressed="${p.bmrEq!=='katch'}">Mifflin–St Jeor<small>Default for most people</small></button><button class="chip" data-a="eq" data-v="katch" aria-pressed="${p.bmrEq==='katch'}" ${bodyFat(p)?'':'disabled style="opacity:.5"'}>Katch–McArdle<small>Needs a reliable body fat value</small></button></div><label class="fl" style="max-width:320px"><span>Stop caffeine before bed</span><select id="caf" data-c1="caf">${[6,8,10].map(h=>`<option value="${h}" ${(p.cafH||6)===h?'selected':''}>${N(h)} hours</option>`).join('')}</select></label></section>
  ${bioSet()}
  ${ntHTML()}
  ${mode!=="demo"&&legacy()?`<section class="stack"><h2>Your previous account data</h2><p>Your weight, food and sleep log from before PINs. We move it to this account and then delete the old one. Days already logged here stay as they are.</p><button class="btn" style="justify-self:start" data-a="pullOld">Move it to this account</button></section>`:""}
  ${consHTML()}
  <section class="stack"><h2>My data: back up or delete</h2><div class="row"><button class="btn o" data-a="backup">Download a backup</button><label class="btn o">Restore a backup<input type="file" id="restore" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label><button class="btn d" data-a="wipe">Delete this account</button></div></section>
  <section class="stack"><h2>Scientific basis</h2>${REFS.map(r=>`<details><summary>${r[0]}</summary><div><p>${dig(r[1])}</p><p class="sm"><a href="${r[3]}" target="_blank" rel="noopener">${r[2]}</a></p></div></details>`).join('')}<p class="mut sm">Food values are approximate references, and local dishes such as machboos and harees are estimates that vary by recipe. The calorie minimum (1500 for men and 1200 for women, and never below 75% of your needs), the alternative-plan rules and the lighter weeks are precautionary choices by the platform. It is for personal tracking and does not diagnose or treat.</p></section></div>`}

 
const A4=[1240,1754],FF='"IBM Plex Sans Arabic",Tahoma,sans-serif',FH='Changa,"IBM Plex Sans Arabic",Tahoma,sans-serif';
class Rep{constructor(t,s){this.t=t;this.s=s;this.pg=[];this.add()}
  add(){const c=document.createElement('canvas');[c.width,c.height]=A4;const x=this.x=c.getContext('2d');this.pg.push(c);x.fillStyle='#fff';x.fillRect(0,0,...A4);this.m=1;x.setTransform(-1,0,0,1,1240,0);x.direction='ltr';x.textAlign='right';
    if(this.pg.length===1){x.fillStyle=TH.m;x.fillRect(0,0,1240,190);this.T(this.t,1160,90,{s:44,b:700,c:'#fff',h:1});this.T(this.s,1160,145,{s:26,c:'#ffe3dd'});this.T('Fitness Zone Track',80,92,{s:34,h:1,c:TH.a,a:'left',b:700});this.y=240}else{x.fillStyle=TH.m;x.fillRect(0,0,1240,18);this.y=80}}
  T(s,x,y,o={}){const M=this.m;if(M){this.x.save();this.x.setTransform(1,0,0,1,0,0);x=1240-x;o={...o,a:{left:'right',right:'left',center:'center'}[o.a||'right']};}s=nmS(isF()?femT(String(s)):String(s));const c=this.x;c.font=`${o.b||400} ${o.s||24}px ${o.h?FH:FF}`;c.fillStyle=o.c||'#1d1420';c.textAlign=o.a||'right';c.fillText(s,x,y);if(M)this.x.restore()}
  wrap(s,w,o={}){const c=this.x;c.font=`${o.b||400} ${o.s||24}px ${FF}`;const r=[];let l='';for(const k of String(s).split(' ')){if(l&&c.measureText(l+' '+k).width>w){r.push(l);l=k}else l=l?l+' '+k:k}r.push(l);return r}
  need(h){if(this.y+h>1670)this.add()}
  h2(s,n=110){this.need(n);this.y+=22;this.T(s,1160,this.y+20,{s:32,b:700,h:1});this.y+=48}
  p(s,o={}){for(const l of this.wrap(s,1080,o)){this.need(40);this.T(l,1160,this.y+24,{s:24,...o});this.y+=38}this.y+=8}
  tiles(a){this.need(150);const w=(1080-(a.length-1)*18)/a.length;a.forEach((t,i)=>{const x=1160-w-i*(w+18);this.x.fillStyle=t[3]||'#f7f1f3';this.x.beginPath();this.x.roundRect(x,this.y,w,130,18);this.x.fill();this.T(t[0],x+w-18,this.y+36,{s:21});let z=36;this.x.font=`700 ${z}px ${FH}`;while(this.x.measureText(t[1]).width>w-34&&z>20)this.x.font=`700 ${--z}px ${FH}`;this.T(t[1],x+w-18,this.y+82,{s:z,b:700,h:1});this.T(t[2]||'',x+w-18,this.y+114,{s:18,c:'#62545f'})});this.y+=150}
  table(cols,rows){const tot=sum(cols.map(c=>c[1])),W=cols.map(c=>c[1]/tot*1080),head=()=>{this.x.fillStyle='#f1e7eb';this.x.fillRect(80,this.y,1080,46);let x=1160;cols.forEach((c,i)=>{this.T(c[0],x-12,this.y+31,{s:20,b:700});x-=W[i]});this.y+=46};this.need(120);head();
    rows.forEach(r=>{const L=r.map((v,i)=>this.wrap(v,W[i]-22,{s:21})),h=Math.max(...L.map(l=>l.length))*30+16;if(this.y+h>1670){this.add();head()}let x=1160;L.forEach((l,i)=>{l.forEach((s,j)=>this.T(s,x-12,this.y+31+j*30,{s:21,b:i?400:600}));x-=W[i]});this.y+=h;this.x.fillStyle='#e6dce1';this.x.fillRect(80,this.y-1,1080,1.5)});this.y+=14}
  ex(x){const H=190;this.need(H);const y=this.y,c=this.x;(one(x.ex.id)?[0]:[0,1]).forEach(u=>{const im=IMG[x.ex.id+u];c.fillStyle='#f7f1f3';c.beginPath();c.roundRect(1160-174-u*186,y,174,174,14);c.fill();if(im){c.save();c.clip();c.drawImage(im,1160-174-u*186,y,174,174);c.restore()}});
    this.T(x.ex.n,785,y+34,{s:25,b:700});this.T(`${N(x.sets)} sets × ${dig(x.reps)}, rest ${N(x.rest)} sec`,785,y+68,{s:21});this.wrap(x.ex.how,660,{s:19}).slice(0,2).forEach((l,i)=>this.T(l,785,y+98+i*27,{s:19,c:'#62545f'}));
    for(let i=0;i<x.sets;i++){c.strokeStyle='#b9b1bb';c.lineWidth=2;c.strokeRect(785-118-i*130,y+138,118,36)}this.y+=H}
  chart(o){const c=this.x;if(this.y+330>1670)this.add();this.x.save();this.x.setTransform(1,0,0,1,0,0);this.m=0;this.chart0(o);this.x.restore();this.m=1}
  chart0(o){const H=300;this.need(H+30);const c=this.x,L=160,Rr=1150,t0=this.y+10,b0=this.y+H-40,all=o.series.flatMap(s=>s.v).filter(v=>v!=null);if(!all.length){this.p('Not enough data in this period.');return}if(o.ref)all.push(o.ref);const bar=o.bar,tk=nice(bar?0:Math.min(...all),Math.max(...all)),lo=tk[0],hi=tk.at(-1),n=o.lab.length,Y=v=>b0-(b0-t0)*(v-lo)/(hi-lo),bw=(Rr-L)/n,X=i=>bar?L+bw*(i+.5):L+(Rr-L)*(n<2?.5:i/(n-1));
    tk.forEach(v=>{c.fillStyle='#e6dce1';c.fillRect(L,Y(v),Rr-L,1.5);this.T(N(v,1),L-12,Y(v)+6,{s:18,c:'#62545f'})});const ev=Math.ceil(n/(Math.max(...o.lab.map(l=>l.length))>9?9:13));o.lab.forEach((l,i)=>{if(i%ev===0)this.T(l,X(i),b0+30,{s:18,c:'#62545f',a:'center'})});
    o.series.forEach(q=>{c.strokeStyle=c.fillStyle=q.c;c.lineWidth=q.dash?2.5:4;c.setLineDash(q.dash?[4,9]:[]);if(bar)q.v.forEach((v,i)=>{if(v){const z=Math.min(44,bw*.64);c.fillRect(X(i)-z/2,Y(v),z,b0-Y(v))}});else if(q.dots)q.v.forEach((v,i)=>{if(v!=null){c.globalAlpha=.45;c.beginPath();c.arc(X(i),Y(v),4,0,7);c.fill();c.globalAlpha=1}});else{c.beginPath();let pen=0;q.v.forEach((v,i)=>{if(v==null){if(!q.join)pen=0;return}c[pen?'lineTo':'moveTo'](X(i),Y(v));pen=1});c.stroke()}});
    if(o.ref){c.strokeStyle='#1d1420';c.lineWidth=2;c.setLineDash([10,8]);c.beginPath();c.moveTo(L,Y(o.ref));c.lineTo(Rr,Y(o.ref));c.stroke()}c.setLineDash([]);this.y+=H+12}
  end(){this.pg.forEach((c,i)=>{this.x=c.getContext('2d');this.T('For personal tracking, not medical advice',1160,1722,{s:18,c:'#62545f'});this.T('© '+new Date().getFullYear()+' Khaled Alhamri',620,1722,{s:18,c:'#62545f',a:'center'});this.T(N(i+1)+' / '+N(this.pg.length),80,1722,{s:18,c:'#62545f',a:'left'})});return this.pg}}
function report(kind){const p=P(),pr=period(V.kind,V.anchor),who=(p.name?p.name+', ':'')+GOALS[p.goal].n,c={w:'#008a94',f:'#b86e00',m:'#d1341f',s:'#5b4bc4'};
  if(kind==='meals'){const T=TT(today()),R=new Rep('Weekly meal plan',who);R.tiles([['Calories',N(T.k),'a day','#fff1cc'],['Protein',N(T.p)+' g','','#dcf4f3'],['Carbs',N(T.c)+' g','','#fff1cc'],['Fat',N(T.f)+' g','','#ffe4de'],['Drinks',N(T.water)+' ml','','#dcf4f3']]);weekFrom().forEach(d=>{const mt=mealTimes(p,d);R.need(330);R.h2(fd(d));R.table([['Meal',2.3],['Time',1.5],['Items (ready-to-eat weight)',7.5]],mealPlan(d).meals.map((m,i)=>[m.n,T12(mt[i]),m.items.map(x=>x.f.n+' '+N(x.g)+' g').join(', ')]))});R.h2('Approximate shopping list');R.p('Weights are for ready-to-eat food.');Object.keys(GROUPS).forEach(k=>{const a=shopList().filter(x=>x.f.g===k);if(a.length)R.p(GROUPS[k]+': '+a.map(x=>x.f.n+' '+(x.g>=1000?N(x.g/1000,1)+' kg':N(x.g)+' g')).join(', '))});return R.end()}
  if(kind==='train'){const R=new Rep('Exercise and sleep schedule',who);weekFrom().forEach(d=>{const s=sess(d),L=isStr(s.t)?session(p,s.t,d,S.swaps||{}):[],z=sleepPlan(p,d);R.need(L.length?330:110);R.h2(fd(d,{weekday:'long',day:'numeric',month:'long'})+': '+ttl(s)+(s.t!=='walk'&&s.sn?' and '+s.sn:''));R.p(`${N(s.min+(s.sm||0))} min at ${T12(p.trainT||'17:00')}, sleep ${T12(z.bed)}, wake-up ${T12(z.wakeN)}.`);L.forEach(x=>R.ex(x))});return R.end()}
  const r=stats(pr.days),q=series(pr),ws=wSeries(pr,r),dg=diag(),T=TT(pr.k==='day'?pr.s:today()),R=new Rep({day:'Daily report',week:'Weekly report',month:'Monthly report',year:'Yearly report'}[pr.k],who+', '+pr.n);
  R.tiles([['Weight change',r.dw==null?'—':(r.dw>=.05?'+':'')+N(r.dw,1)+' kg','Trend '+N(r.wEnd??wNow(),1)+' kg','#dcf4f3'],['Average calories',N(avg(r.k)),'Goal '+N(avg(r.kt)??T.k),'#fff1cc'],['Average protein',r.p.length?N(avg(r.p))+' g':'—','Goal '+N(avg(r.pt)??T.p)+' g','#fff1cc']]);
  R.tiles([['Exercise',N(r.wo)+' of '+N(r.wp),N(r.ac)+' minutes of activity','#ffe4de'],['Average sleep',r.s.length?dur(avg(r.s)*60):'—','Goal '+N(p.sleepH,1)+' hours','#e9e6ff'],['Score',r.sc.length?N(avg(r.sc))+'%':'—',N(r.log)+' Food days logged']]);
  R.h2('Weight (kg)');R.chart({lab:ws.lab,series:[{v:ws.pl,c:'#62545f',dash:1},{v:ws.raw,c:c.w,dots:1},{v:ws.tr,c:c.w,join:1}]});R.p('The solid line is your weight trend, dots are weigh-ins, and the dashed line is the planned path.',{s:20,c:'#62545f'});
  if(pr.k!=='day'){R.h2('Calories',430);R.chart({bar:1,lab:q.lab,series:[{v:q.k,c:c.f}],ref:T.k});R.h2('Sleep (hours)',430);R.chart({bar:1,lab:q.lab,series:[{v:q.s,c:c.s}],ref:p.sleepH});R.h2('Activity minutes',430);R.chart({bar:1,lab:q.lab,series:[{v:q.a,c:c.m}]})}
  R.h2('Details');
  if(pr.k==='year')R.table([['Month',2],['Calories',1.4],['Protein',1.4],['Sleep',1.5],['Exercise',1.5],['Activity',1.4],['Weight change',1.6]],q.ms.map((m,i)=>[m.n,q.st[i]]).filter(x=>x[1]&&(x[1].log||x[1].w.length||x[1].ac)).map(([n,s])=>[n,N(avg(s.k)),s.p.length?N(avg(s.p))+' g':'—',s.s.length?N(avg(s.s),1)+' h':'—',N(s.wo)+' / '+N(s.wp),N(s.ac)+' min',s.dw==null?'—':N(s.dw,1)+' kg']));
  else if(pr.k==='day'){const d=D[pr.s]||{};R.table([['Meal',2],['Item',4],['Weight',1.4],['Calories',1.4],['Protein',1.4]],(d.food||[]).map(x=>[mealSlots(p)[x.s]?.n||'other',x.n,N(x.g)+' g',N(x.k),N(x.p,1)+' g']));(d.act||[]).forEach(a=>R.p(`${a.n}: ${N(a.min)} min`));score(pr.s).parts.forEach(x=>R.p(`${x.n}: ${N(x.v*x.w)} of ${N(x.w)}`))}
  else R.table([['Today',2.5],['Weight',1.2],['Calories',1.3],['Protein',1.3],['Sleep',1.5],['Activity',1.2],['Score',1.3]],pr.days.filter(d=>hasData(D[d])&&d<=today()).map(d=>{const x=D[d],e=eaten(x);return[fd(d,{weekday:'long',day:'numeric',month:'short'}),x.w?N(x.w,1):'—',e.k?N(e.k):'—',e.p?N(e.p)+' g':'—',slp(x)?dur(slp(x)):'—',N(aMin(x))+' min',N(score(d).v)+'%']}));
  R.h2('Plan status today');R.p(STX[dg.st][0]+'. '+dig(STX[dg.st][1]));dg.why.forEach(w=>R.p('• '+dig(w[1])));if(dg.alt.length){R.p('Suggested options:',{b:700});dg.alt.forEach(a=>R.p('• '+a.t+(a.best?' (best fit)':'')))}
  return R.end()}
async function toPDF(pgs){const enc=new TextEncoder(),parts=[],off=[];let len=0;const put=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length},obj=(n,f)=>{off[n]=len;put(n+' 0 obj\n');f();put('\nendobj\n')};
  put('%PDF-1.4\n');const n=pgs.length;obj(1,()=>put('<</Type/Catalog/Pages 2 0 R>>'));obj(2,()=>put(`<</Type/Pages/Count ${n}/Kids[${pgs.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`));
  for(let i=0;i<n;i++){const j=new Uint8Array(await(await new Promise(r=>pgs[i].toBlob(r,'image/jpeg',.9))).arrayBuffer()),a=3+i*3,s='q 595.28 0 0 841.89 0 0 cm /I Do Q';obj(a,()=>put(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I ${a+1} 0 R>>>>/Contents ${a+2} 0 R>>`));obj(a+1,()=>{put(`<</Type/XObject/Subtype/Image/Width ${A4[0]}/Height ${A4[1]}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n`);put(j);put('\nendstream')});obj(a+2,()=>put(`<</Length ${s.length}>>\nstream\n${s}\nendstream`))}
  const x=len,m=3+n*3;put(`xref\n0 ${m}\n0000000000 65535 f \n`+Array.from({length:m-1},(_,i)=>String(off[i+1]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${m}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
let RP=null,RF=null;const IMG={};
const loadFigs=ids=>Promise.all(ids.flatMap(id=>(one(id)?[0]:[0,1]).map(async u=>{if(IMG[id+u])return;try{const b=await(await fetch(src(id,u))).blob(),i=new Image(),o=URL.createObjectURL(b);await new Promise((r,j)=>{i.onload=r;i.onerror=j;i.src=o});IMG[id+u]=i}catch{}})));
function vReports(){const k=V.rep,pr=period(V.kind,V.anchor);return`<div class="wrap sec stack" style="--g:20px"><h1>Reports</h1><div class="chips">${[['perf','Performance report','Weight, food, exercise and sleep'],['meals','Meal plan','7 days with shopping'],['train','Exercise and sleep schedule','With illustrations and boxes to record progress']].map(x=>`<button class="chip" data-a="rep" data-v="${x[0]}" aria-pressed="${k===x[0]}">${x[1]}<small>${dig(x[2])}</small></button>`).join('')}</div>
  ${k==='perf'?`<div class="seg">${KINDS.map(x=>`<button data-a="kind" data-v="${x[0]}" aria-pressed="${V.kind===x[0]}">${x[1]}</button>`).join('')}</div><div class="row"><button class="ib" data-a="pshift" data-v="-1" aria-label="Previous">${ic('pv')}</button><h2>${pr.n}</h2><button class="ib" data-a="pshift" data-v="1" aria-label="Next" ${pr.e>=today()?'disabled style="opacity:.3"':''}>${ic('nx')}</button></div>`:''}
  <div class="row"><button class="btn a" data-a="pdf">${ic('rep')} Save PDF to print</button><button class="btn o" data-a="csv">Full log (CSV)</button></div><p class="sm mut">To print: save the file, then choose Print from the share menu or a PDF viewer.</p><div class="pgs" id="pgs"><p class="mut">Preparing the preview.</p></div></div>`}
async function preview(){const el=$('#pgs');if(!el)return;RF=null;try{await Promise.race([Promise.all(['700 30px Changa','400 24px "IBM Plex Sans Arabic"','600 24px "IBM Plex Sans Arabic"','700 24px "IBM Plex Sans Arabic"'].map(f=>document.fonts.load(f,'Weight 12'))),new Promise(r=>setTimeout(r,3000))])}catch{}
  if(V.rep==='train')await loadFigs([...new Set(weekFrom().flatMap(d=>{const t=sess(d).t;return isStr(t)?session(P(),t,d,S.swaps||{}).map(x=>x.ex.id):[]}))]);
  if(!$('#pgs'))return;RP=report(V.rep);$('#pgs').innerHTML=RP.map((c,i)=>`<img alt="Page ${i+1} of the report" src="${c.toDataURL('image/jpeg',.8)}">`).join('');RF=await toPDF(RP)}
async function saveFile(name,data){let dl=null;try{dl=globalThis.claude?.use?await claude.use('downloads'):null}catch{}
  if(!dl&&WEB){const ty={pdf:'application/pdf',csv:'text/csv',ics:'text/calendar',json:'application/json'}[name.split('.').pop()]||'',bl=data instanceof Blob?data:new Blob([data],{type:ty}),fl=new File([bl],name,{type:ty||bl.type});
    if(matchMedia('(pointer:coarse)').matches&&!/ics$/.test(name)&&navigator.canShare?.({files:[fl]}))try{return await navigator.share({files:[fl]})}catch(e){if(e.name==='AbortError')return}
    const u=URL.createObjectURL(fl),l=document.createElement('a');l.href=u;l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(u),6e4);return}
  if(!dl){toast('Saving is not available in this view. Open the page from claude.ai');return}
  try{await dl.save({filename:name,data});toast('File saved')}catch(e){if(e?.code!=='declined')toast(e?.code==='host_unavailable'?'This app does not save files. Open the page in a browser':'Could not save. Try again')}}
function csv(){const q=v=>`"${String(v??'').replace(/"/g,'""').replace(/^([=+@-])/,"'$1")}"`,n=v=>v==null||v===0?'':Math.round(v*10)/10;const h=['Date','Weight kg','Calories','Calorie goal','Protein g','Carbs g','Fat g','Fiber g','Water ml','Activity minutes','Workout done','Sleep hours','Score %','Note'];
  return'\ufeff'+[h.map(q).join(','),...Object.keys(D).sort().filter(d=>hasData(D[d])).map(d=>{const x=D[d],e=eaten(x);return[d,n(x.w),n(e.k),n(TT(d).k),n(e.p),n(e.c),n(e.t),n(e.b),n(x.water),n(aMin(x)),x.wo?.done?'Yes':'',n(slp(x)/60),score(d).v,q(x.note)].join(',')})].join('\r\n')}

 
function demo(){const R=rng('demo7'),t=today();S={p:{...DEF(),name:'Salem',sex:'m',scr:'ok',age:38,h:174,w0:91,target:80,meas:{waist:101},start:addD(t,-60),start0:addD(t,-60)},custom:[],log:[],ui:S.ui||{}};D={};mode='demo';bust();let w=91;
  for(let i=60;i>=0;i--){const d=addD(t,-i),T=targets(S.p,91,{date:d}),s=buildWeek(S.p)[toD(d).getDay()],mp=buildDay(S.p,T,FOODS,d,{}),x={};w-=i>22?.066:.012;
    if(R()<.75)x.w=+(w+(R()-.5)*1).toFixed(1);const n=i?4:2;x.food=R()<.9||i===0?mp.meals.slice(0,n).flatMap(m=>m.items.map(q=>logItem(q.f,r5(q.g*(i>22?.92+R()*.16:1+R()*.24))||5,m.i))):[];
    x.water=i?r10(T.water*(.6+R()*.5)):1000;const done=R()<(i>22?.85:.5);x.wo=i?{done,min:s.min,k:Math.round(metKcal(sessMet(s.t),w,s.min))}:{done:false};if(R()<.9)x.sl={bed:mh(1330+R()*80+(i<=22?35:0)),wake:mh(315+R()*25),q:3+Math.round(R()*2)};
    if(i%14===4)x.meas={waist:+(101-(60-i)*.06).toFixed(1),neck:40};x.T={k:T.k,p:T.p,c:T.c,f:T.f,water:T.water};x.se=seOf(s);D[d]=x}bust()}
const logItem=(f,g,s)=>{const m=mac(f,g),r=v=>Math.round(v*10)/10;return{s,f:f.id,n:f.n,g,k:Math.round(m.k),p:r(m.p),c:r(m.c),t:r(m.t),b:r(m.b)}};

 
let PL=null,AC=null,WL=null;
const mmss=s=>{s=Math.max(0,Math.round(s));return dig(Math.floor(s/60)+':'+pad(s%60))};
function beep(f=880,d=.16){if(PL?.mute||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d)}catch{}}
const wo=dt=>PL?.fr||D[dt]?.wo||{},exN=(dt,id)=>wo(dt).ex?.[id]||0,exF=(dt,x)=>(wo(dt).fx||[]).includes(x.ex.id)||exN(dt,x.ex.id)>=x.sets;
const lastSet=(id,i,dt)=>{for(const d of Object.keys(D).sort().reverse()){if(d>dt)continue;const s=D[d]?.wo?.sets?.[id];if(!s)continue;if(d===dt&&!s[i]?.[1]&&!s[i-1])continue;const v=s[i]?.[1]?s[i]:d===dt?s[i-1]:s.filter(z=>z?.[1]).at(-1);if(v?.[1])return v}return null};
const CAR=ss=>ss.t==='int'?[{n:'Warm-up',s:300,e:'Easy'},...Array.from({length:8},()=>[{n:'Hard effort',s:60,e:'Only a few words',h:1},{n:'Easy movement',s:90,e:'Catch your breath'}]).flat(),{n:'Cool-down',s:300,e:'Easy'}]:[{n:esc(ttl(ss)),s:Math.max(1,ss.min+(ss.walk||0))*60,e:'You can talk but not sing'}];
function openPl(i){const dt=V.date,ss=sess(dt);if(dt>today())return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();AC.resume?.()}catch{}
  try{navigator.wakeLock?.request('screen').then(w=>{if(PL)WL=w;else w.release()}).catch(()=>{})}catch{}
  const L=isStr(ss.t)?session(P(),ss.t,dt,S.swaps||{}):null;
  if(L){let k=i??L.findIndex(x=>!exF(dt,x));if(k<0)k=0;PL={dt,ss,L,i:k,ph:'ready',sa:0,s0:0,wa:0,base:wo(dt).sec||0};pickSet()}else PL={dt,ss,tm:1,car:CAR(ss),ph:'ready',acc:0,base:0,cs:0};
  PL.mute=S.ui?.mute;document.body.style.overflow='hidden';$('#ply').hidden=false;plR()}
function pickSet(){const x=PL.L[PL.i];PL.set=exF(PL.dt,x)?0:Math.min(exN(PL.dt,x.ex.id),x.sets-1);preset()}
function preset(){const x=PL.L[PL.i],v=PL.fr?.sets[x.ex.id]?.[PL.set-1]||lastSet(x.ex.id,PL.set,PL.dt),lo=parseInt(x.reps);PL.prev=v;PL.kg=v?.[0]??(x.ex.eq==='b'?null:0);PL.rp=v?.[1]??lo}
const secs=()=>PL.base+(PL.tm?PL.acc+(PL.ph==='work'?(Date.now()-PL.w0)/1000:0):PL.sa+(PL.s0?(Date.now()-PL.s0)/1000:0));
 
const clk=on=>{if(PL.tm)return;if(on){PL.s0||=Date.now()}else if(PL.s0){PL.sa+=(Date.now()-PL.s0)/1000;PL.s0=0}},wsec=()=>PL.wa+(PL.pz?0:(Date.now()-PL.w0)/1000);
function closePl(){if(!PL)return;if(PL.L&&!PL.fr&&PL.ph!=='sum'&&Object.keys(wo(PL.dt).ex||{}).length&&!wo(PL.dt).done){const s=Math.round(secs());setDay(PL.dt,d=>{d.wo={...(d.wo||{}),sec:s}})}
  PL=null;try{WL?.release()}catch{}WL=null;document.body.style.overflow='';$('#ply').hidden=true;$('#ply').innerHTML='';render(true)}
function markSet(full){const x=PL.L[PL.i],id=x.ex.id,n=PL.set,kg=PL.kg||null,r=PL.rp,up=PL.fr?f=>f({wo:PL.fr}):f=>setDay(PL.dt,f);up(d=>{const w=d.wo=d.wo||{done:false};w.ex=w.ex||{};
    if(!full||full==='with'){w.sets=w.sets||{};const a=w.sets[id]=w.sets[id]||[];while(a.length<=n)a.push([null,null]);a[n]=[kg,r];w.ex[id]=Math.max(w.ex[id]||0,n+1)}
    if(full){w.fx=[...new Set([...(w.fx||[]),id])];w.ex[id]=w.ex[id]||0}})}
function goRest(m,s){PL.pz=0;clk(true);PL.ph='rest';PL.rm=m;PL.rt=s;PL.end=Date.now()+s*1000;PL.bp=9;plR()}
function nextEx(){const n=PL.L.length;for(let k=1;k<=n;k++){const j=(PL.i+k)%n;if(!exF(PL.dt,PL.L[j]))return j}return-1}
function endRest(){if(PL.rm==='set'){PL.set++;preset();PL.ph='work';PL.w0=Date.now();PL.wa=0;PL.pz=0}else{PL.i=PL.nx;pickSet();PL.ph='ready';clk(false)}plR()}
function finish(){if(PL.fr)return frFinish();clk(false);const A0=awards().filter(x=>x.ok).map(x=>x.id);const s=secs(),m=Math.max(1,Math.round(s/60)),ss=PL.ss,w=wNow();PL.sum={m,k:Math.round(metKcal(sessMet(ss.t),w,m))};
  if(PL.car&&ss.sm&&ss.t==='walk'&&!ss.min){const x=buildWeek(P())[toD(PL.dt).getDay()].sp[0];if(x){PL.sum.k=Math.round(metKcal(x.met,w,m));setDay(PL.dt,d=>{d.act=[...(d.act||[]).filter(a=>a.sp!==x.k),{id:x.id,n:x.n,min:m,v:x.v,sp:x.k,k:PL.sum.k}]});PL.ph='sum';plR();return}}
  setDay(PL.dt,d=>{d.wo={...(d.wo||{}),done:true,min:m,sec:Math.round(s),k:PL.sum.k}});PL.nw=awards().filter(x=>x.ok&&!A0.includes(x.id));PL.ph='sum';beep(660);setTimeout(()=>beep(880),170);setTimeout(()=>beep(1180,.3),340);plR()}
const segs=()=>{if(PL.sp)return`<div class="sg"><i><b id="spb1" style="width:${pct()}%"></b></i></div>`;if(PL.car){const c=PL.car;return`<div class="sg">${c.map((x,i)=>`<i style="flex:${x.s}"><b data-cs="${i}" style="width:0"></b></i>`).join('')}</div>`}
  return`<div class="sg">${PL.L.map((x,i)=>{const v=exF(PL.dt,x)?100:exN(PL.dt,x.ex.id)/x.sets*100;return`<button data-a="plJump" data-v="${i}" class="${i===PL.i?'on':''}" aria-label="${x.ex.n}"><b style="width:${v}%"></b></button>`}).join('')}</div>`};
function pct(){return PL.sp?PL.gt==='open'?0:clamp(gv()/PL.tgt*100,0,100):PL.car?clamp(secs()/sum(PL.car.map(x=>x.s))*100,0,100):avg(PL.L.map(x=>exF(PL.dt,x)?1:exN(PL.dt,x.ex.id)/x.sets))*100}
function plR(){const e=$('#ply');if(!PL)return;e.dataset.ph=PL.ph;e.toggleAttribute('data-sp',!!PL.sp);const x=PL.L?.[PL.i],ph=PL.ph,foot=(l)=>`<footer><div class="row sp"><b>${l}</b><b class="num" id="ppc">${N(pct())}%</b></div>${segs()}</footer>`,head=t=>`<header><button class="ib" data-a="plX" aria-label="Exit">${ic('x')}</button><b>${t}</b><span class="num" id="pel">${mmss(secs())}</span><button class="ib" data-a="plMute" aria-label="${PL.mute?'Sound on':'Sound off'}"><svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>${PL.mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 8.500a5 5 0 010 7M19.5 6a8.5 8.5 0 010 12"/>'}</svg></button></header>`;
  const step=(k,v,n,s)=>`<div class="stp"><span>${n}</span><div><button data-a="plS" data-k="${k}" data-v="${-s}" aria-label="Less ${n}">${ic('minus')}</button><b class="num" id="st-${k}">${N(v,1)}</b><button data-a="plS" data-k="${k}" data-v="${s}" aria-label="More ${n}">${ic('plus')}</button></div></div>`;
  let h='',cls='';
  if(ph==='exit'){h=head('Leave workout')+`<main class="mid"><h1>Done for today?</h1><p>${PL.sp?mmss(secs())+' of '+esc(PL.sp.n):`You completed ${N(pct())}% of the session`}.</p><button class="btn a xl" data-a="plBack">${ic('play')} Resume workout</button><button class="btn o xl" data-a="plLater">${PL.tm||PL.fr?'Leave without saving':'Save and finish later'}</button><button class="btn o xl" data-a="plEnd">${PL.sp||PL.fr?'Finish and save':'End the session and count it as complete'}</button></main>`}
  else if(PL.sp){if(ph==='sum')cls='win';h=spHTML(head,foot)}
  else if(ph==='sum'){cls='win';const n=PL.L?sum(PL.L.map(y=>exN(PL.dt,y.ex.id))):0;h=`<main class="mid"><div class="cup">${ic('medal')}</div><h1>Well done${P().name?' , '+esc(first1(P().name)):''}</h1><p>You finished ${esc(PL.ttl||ttl(PL.ss))}.</p><div class="stt"><div><b>${N(PL.sum.m)}</b>min</div>${PL.L?`<div><b>${N(PL.L.filter(y=>exF(PL.dt,y)).length)}</b>exercises</div><div><b>${N(n)}</b>sets</div>`:''}<div><b>${N(PL.sum.k)}</b>kcal approx.</div></div>${nwH()}<p>Take two minutes to cool down and breathe, and drink some water.</p><button class="btn a xl" data-a="plClose">${ic('check')} Done</button></main>`}
  else if(ph==='rest'){cls='rst';const n=PL.rm==='set'?x:PL.L[PL.nx],C=2*Math.PI*92;h=head('Rest')+`<main class="mid"><svg viewBox="0 0 220 220" class="rng"><circle cx="110" cy="110" r="92" class="r0"/><circle cx="110" cy="110" r="92" class="r1" id="prg" stroke-dasharray="${C}" transform="rotate(-90 110 110)"/><text x="110" y="126" text-anchor="middle" id="prt">${mmss(PL.rt)}</text></svg><div class="row"><button class="btn o" data-a="plRest" data-v="-15">− 15 s</button><button class="btn a" data-a="plSkip">${PL.rm==='set'?'Start the set now':'Skip rest'}</button><button class="btn o" data-a="plRest" data-v="15">+ 15 s</button></div><button class="btn o hld ${PL.pz?'on':''}" data-a="plHold">${ic(PL.pz?'play':'pause')} ${PL.pz?'Resume time':'Pause time'}</button><div class="nxt">${pic(src(n.ex.id,1),n.ex.n,1)}<div><span>${PL.rm==='set'?'Next: set '+N(PL.set+2)+' of '+N(n.sets):'Next exercise'}</span><b>${n.ex.n}</b><span>${N(n.sets)} sets × ${dig(n.reps)}</span></div></div></main>`+foot(`Exercise ${N(PL.i+1)} of ${N(PL.L.length)}`)}
  else if(PL.car){const tot=sum(PL.car.map(y=>y.s));h=head(esc(ttl(PL.ss)))+`<main class="mid"><div class="pim">${pic('img/a-'+(PL.ss.t==='walk'&&!PL.ss.sm?'walking':'running')+'.webp','',1)}</div><h1 id="pcn">${PL.car[PL.cs].n}</h1><p id="pce">${PL.car[PL.cs].e}</p><div class="clk num" id="pck"></div><p class="sm mut">Full duration ${N(tot/60)} min</p></main><div class="act">${ph==='work'?`<button class="btn o xl" data-a="plPause">Pause</button>`:`<button class="btn a xl" data-a="plGo">${ic('play')} ${PL.acc?'Continue':'Start workout'}</button>`}${PL.acc||ph==='work'?`<button class="btn xl" data-a="plEnd">${ic('check')} Finish exercise</button>`:''}</div>`+foot('Exercise progress')}
  else{const w=ph==='work',last=PL.set+1>=x.sets;h=head(`Exercise ${N(PL.i+1)} of ${N(PL.L.length)}`)+`<main><div class="pim mv" id="pmv">${pic(src(x.ex.id,0),x.ex.n,1)}${one(x.ex.id)?'':pic(src(x.ex.id,1),'',1)}</div><h1>${x.ex.n}</h1><p class="tgt">${N(x.sets)} sets × ${dig(x.reps)}, rest ${N(x.rest)} sec</p>
   <div class="dots">${Array.from({length:x.sets},(_,i)=>`<span class="${i<exN(PL.dt,x.ex.id)?'ok':i===PL.set?'now':''}">${i<exN(PL.dt,x.ex.id)?ic('check'):N(i+1)}</span>`).join('')}</div>
   ${w?`<div class="ckr"><div class="clk num ${PL.pz?'pzd':''}" id="pck">0:00</div><button class="btn o hld ${PL.pz?'on':''}" data-a="plHold">${ic(PL.pz?'play':'pause')} ${PL.pz?'Resume time':'Pause time'}</button></div><div class="stps">${step('rp',PL.rp,x.hold?'Seconds':'Reps',x.hold?5:1)}${x.ex.eq==='b'?'':step('kg',PL.kg,'Weight (kg)',1)}</div>`:`<p>${x.ex.how}</p>${PL.prev?`<p class="sm mut">Last time: ${PL.prev[0]?N(PL.prev[0],1)+' kg × ':''}${N(PL.prev[1])} ${x.hold?'sec':'reps'}</p>`:''}`}</main>
   <div class="act">${w?`${last?'':`<button class="btn o xl" data-a="plSet">${ic('check')} Finished set ${N(PL.set+1)}</button>`}<button class="btn xl" data-a="plDone">${ic('check')} Finish exercise</button>`:`<button class="btn a xl" data-a="plGo">${ic('play')} Start workout</button>`}</div>`+foot('Session progress')}
  e.className=cls;e.innerHTML=fem(h);plT()}
function plT(){if(!PL)return;const q=i=>document.getElementById(i),el=q('pel');if(el)el.textContent=mmss(secs());
  if(PL.ph==='rest'){const l=(PL.pz?PL.left:PL.end-Date.now())/1000,n=Math.ceil(l);q('prt').textContent=mmss(Math.max(0,n));q('prg').style.strokeDashoffset=2*Math.PI*92*(1-clamp(l/PL.rt,0,1));if(PL.pz)return;if(n<=3&&n>0&&n<PL.bp){PL.bp=n;beep(700,.1)}if(l<=0){beep(1100,.35);try{navigator.vibrate?.(300)}catch{}endRest()}}
  else if(PL.sp){if(PL.ph==='work'){spTick();q('pck').textContent=mmss(secs());q('lk').textContent=N(PL.kc);if(q('lkm'))q('lkm').textContent=N(PL.km,2);q('ppc').textContent=N(pct())+'%';q('spb1').style.width=pct()+'%';if(pct()>=100&&!PL.hit){PL.hit=1;beep(1100,.4);toast('You reached your goal. Keep going if you like')}if(Date.now()-(PL.ls||0)>8000){PL.ls=Date.now();live()}}}
  else if(PL.car&&PL.ph!=='sum'&&PL.ph!=='exit'){const s=secs();let a=0,i=0;while(i<PL.car.length-1&&s>=a+PL.car[i].s){a+=PL.car[i].s;i++}if(i!==PL.cs){PL.cs=i;beep(PL.car[i].h?1100:700,.35);try{navigator.vibrate?.(250)}catch{}}
    q('pcn').innerHTML=PL.car[i].n;q('pce').textContent=isF()?femT(PL.car[i].e):PL.car[i].e;q('pck').textContent=mmss(Math.ceil(a+PL.car[i].s-s));q('ppc').textContent=N(pct())+'%';let c=0;PL.car.forEach((x,j)=>{const b=document.querySelector(`[data-cs="${j}"]`);if(b)b.style.width=clamp((s-c)/x.s*100,0,100)+'%';c+=x.s});if(PL.ph==='work'&&s>=c)finish()}
  else if(PL.ph==='work'){const c=q('pck');if(c)c.textContent=mmss(wsec())}}
let fl=0;setInterval(()=>{if(!PL)return;plT();if(++fl%5===0&&!calm())$('#pmv')?.classList.toggle('b')},250);
const PACT={
 play(v){openPl(v===''||v==null?undefined:+v)},
 plGo(){if(PL.gp)PL.gp.l=null;PL.ph='work';PL.w0=PL.lt=Date.now();PL.wa=0;PL.pz=0;PL.ls=0;clk(true);beep(900);plR()},
 plPause(){if(PL.sp)spTick();PL.acc+=(Date.now()-PL.w0)/1000;PL.ph='ready';if(PL.sp)live();plR()},
 plS(v,b){const k=b.dataset.k;PL[k]=clamp((PL[k]||0)+ +v,0,k==='kg'?400:600);$('#st-'+k).textContent=N(PL[k],1)},
 plSet(){markSet();goRest('set',PL.L[PL.i].rest)},
 plDone(){markSet('with');const j=nextEx();if(j<0)return finish();PL.nx=j;goRest('ex',Math.max(60,PL.L[PL.i].rest))},
 plRest(v){if(PL.pz)PL.left=Math.max(1000,PL.left+ +v*1000);PL.end+= +v*1000;PL.rt=Math.max(5,PL.rt+ +v);PL.bp=9;plT()},
 plSkip(){PL.pz=0;clk(true);endRest()},
 plHold(){if(PL.pz){PL.pz=0;clk(true);if(PL.ph==='rest')PL.end=Date.now()+PL.left;else PL.w0=Date.now()}else{if(PL.ph==='rest')PL.left=Math.max(1000,PL.end-Date.now());else PL.wa=wsec();PL.pz=1;clk(false)}plR()},
 plJump(v){if(PL.ph==='work'&&!PL.car)return toast('Finish the current exercise first');PL.i=+v;pickSet();PL.ph='ready';plR()},
 plMute(){PL.mute=!PL.mute;S.ui={...(S.ui||{}),mute:PL.mute};save('main');plR()},
 plX(){if(PL.ph==='exit')return PACT.plBack();const any=PL.tm?PL.acc>0||PL.ph==='work':Object.keys(wo(PL.dt).ex||{}).length>0||PL.ph==='work';if(!any||PL.ph==='sum'||wo(PL.dt).done&&!PL.tm)return closePl();if(PL.sp&&PL.ph==='work')spTick();if(PL.tm&&PL.ph==='work')PL.acc+=(Date.now()-PL.w0)/1000;PL.was=PL.tm?'ready':PL.ph;if(!PL.pz){PL.left=PL.ph==='rest'?PL.end-Date.now():0;if(PL.ph==='work'&&!PL.tm)PL.wa=wsec()}clk(false);PL.ph='exit';plR()},
 plBack(){PL.ph=PL.was;if(!PL.tm){if(PL.ph==='rest')PL.end=Date.now()+Math.max(1000,PL.left);PL.w0=Date.now();if(PL.ph!=='ready'&&!PL.pz)clk(true)}plR()},
 plLater(){if(PL.sp){PL.ph='sum';live()}const fr=PL.fr;closePl();toast(!fr&&wo(V.date).ex?'Your progress is saved. You will resume where you stopped':'Workout closed')},
 plEnd(){if(PL.sp)return spFinish();if(PL.car&&PL.ph==='work'){PL.acc+=(Date.now()-PL.w0)/1000;PL.ph='ready'}finish()},plClose(){closePl()}
};
addEventListener('keydown',e=>{if(e.key==='Escape'&&PL&&!dlg.open)PACT.plX()});

 
const FRN={b:'Home exercises',d:'Dumbbell exercises',g:'Gym machines','':'Chosen exercises'},FRP={b:'home',d:'db',g:'gym'};
const libQ=()=>V.libE??{home:'b',db:'b',gym:'g'}[P().place];
const frX=e=>{const p=P(),hold=/in seconds/i.test(e.how),r={m:[8,12],r:[8,12],l:[10,15],f:[10,15]}[GOALS[p.goal].mix];return{key:'f'+e.id,ex:e,sets:p.level===1?2:3,reps:hold?'20 to 40 s':`${r[0]} to ${r[1]}`,hold,rest:60}};
const frSes=q=>session({...P(),place:FRP[q]||P().place},'F',today());
function openFree(L,n){if(!L.length)return;shut();V.date=today();const dt=today();try{AC??=new(window.AudioContext||window.webkitAudioContext)();AC.resume?.()}catch{}
 try{navigator.wakeLock?.request('screen').then(w=>{if(PL)WL=w;else w.release()}).catch(()=>{})}catch{}
 PL={dt,ss:{t:'F',min:0},L,i:0,ph:'ready',sa:0,s0:0,wa:0,base:0,fr:{ex:{},fx:[],sets:{}},ttl:n};pickSet();PL.mute=S.ui?.mute;document.body.style.overflow='hidden';$('#ply').hidden=false;plR()}
function frFinish(){clk(false);const s=secs(),m=Math.max(1,Math.round(s/60)),n=sum(Object.values(PL.fr.ex)),c=PL.L.filter(x=>exN(PL.dt,x.ex.id)).length;if(!n)return closePl();const A0=awards().filter(x=>x.ok).map(x=>x.id);PL.sum={m,k:Math.round(metKcal(3.5,wNow(),m))};
 setDay(PL.dt,d=>{d.act=[...(d.act||[]),{u:Date.now().toString(36),id:'res',n:PL.ttl,min:m,v:0,k:PL.sum.k,ne:c,ns:n}]});PL.nw=awards().filter(x=>x.ok&&!A0.includes(x.id));PL.ph='sum';beep(660);setTimeout(()=>beep(880),170);setTimeout(()=>beep(1180,.3),340);plR()}
const frTop=q=>{if(held())return'';const L=frSes(q),t=Math.round(sum(L.map(x=>x.sets*45+x.sets*x.rest))/60),k=(V.pk||[]).length;return`<section class="pan m stack" style="--g:10px"><h2>${q==='b'?'Start a home session now':q==='d'?'Start a dumbbell session now':q==='g'?'Start a gym session now':'Start a full session now'}</h2><p>${N(L.length)} exercises for the whole body, about ${N(t)} min, with a timer and rest between sets.</p><button class="btn a xl" data-a="frAll" data-v="${q}">${ic('play')} Start session</button><p class="sm">Or tap + on the exercises you want, then start only those.</p></section>${k?`<div class="pkb"><b>Chosen: ${N(k)}</b><button class="btn a" data-a="frPk">${ic('play')} Start these</button><button class="btn o" data-a="frClr">Clear</button></div>`:''}`};
const frBtn=id=>held()?'':`<div class="lba"><button data-a="frOne" data-v="${id}" aria-label="Start workout">${ic('play')} Start</button><button data-a="frP" data-v="${id}" aria-pressed="${(V.pk||[]).includes(id)}" aria-label="Add to my session">${ic((V.pk||[]).includes(id)?'check':'plus')}</button></div>`;
const FACT={frAll(q){openFree(frSes(q),FRN[q]||FRN[''])},frOne(id){const e=EX.find(x=>x.id===id);openFree([frX(e)],e.n)},frP(id){V.pk=(V.pk||[]).includes(id)?V.pk.filter(x=>x!==id):[...(V.pk||[]),id];render(true)},frClr(){V.pk=[];render(true)},
 frPk(){const l=(V.pk||[]).map(i=>EX.find(e=>e.id===i)).filter(Boolean);V.pk=[];openFree(l.map(frX),l.length===1?l[0].n:l.every(e=>e.eq==='b')?FRN.b:FRN[''])}};

 
const CATS=[['Walking and running',['walks','walk','brisk','vbrisk','jogw','jog','run','hike','stairs','nord']],['Swimming and water',['swim','swims','swimf','swimx','wateraer','kayak','snork']],['Ball and racket',['foot','footc','padel','bask','vol2','beach','hand','ten','squash','bad','tt','crick','golf','bowl']],['Cycling and machines',['bikel','bike','bikes','ell','row','stairm']],['Fitness and flexibility',['res','resv','circ','hiit','cali','caliv','rope','aero','dance','pil','yoga','str']],['Other sports',['box','mart','kick','horse','climb','skate']]];
const WSP=[[2.5,2.3],[3.5,2.8],[4,3],[5,3.8],[6,4.8],[6.8,5.5],[7.6,7],[8.5,8.5]],RSP=[[5.1,3.3],[6.6,6.5],[7.3,7.8],[8.2,8.5],[9.1,9],[9.9,9.3],[10.8,10.5],[11.3,11],[12.1,11.8],[12.9,12],[13.8,12.5],[14.5,13],[15.3,14.8],[16.1,14.8],[17.7,16.8],[19.3,18.5]];
const SPD={walks:4,walk:5,brisk:6,vbrisk:6.8,jogw:6.8,jog:8,run:9.7},isRun=id=>/^(run|jog)/.test(id),isDist=id=>id in SPD||/^(hike|nord|swim|bike|row|kayak)/.test(id);
const metSp=(id,v)=>{const T=isRun(id)?RSP:WSP;if(v<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(v<=T[i][0]){const[a,b]=[T[i-1],T[i]];return b[0]===a[0]?b[1]:a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])}return T.at(-1)[1]};
const nwH=()=>(PL.nw||[]).map(x=>`<div class="nxt" style="justify-content:center">${ic(x.ico)}<div><span>New award</span><b>${x.nm}</b></div></div>`).join('');
const spName=a=>a.n.replace(/ \([^)]*\)/g,'');
const pace=(km,min)=>km>0?mmss(min*60/km)+' min/km':'—';
const GT={min:['Duration','min',[15,30,45,60,90]],kcal:['Calories','kcal',[100,200,300,400,500]],km:['Distance','km',[1,2,3,5,10]],open:['Open','',[]]};
const gv=()=>PL.gt==='kcal'?PL.kc:PL.gt==='km'?PL.km:secs()/60;
const sport0=id=>ACTS.find(a=>a.id===id);
function sportDlg(){const r={};Object.keys(D).sort().slice(-45).forEach(d=>(D[d]?.act||[]).forEach(a=>r[a.id]=(r[a.id]||0)+1));const fav=Object.keys(r).filter(sport0).sort((a,b)=>r[b]-r[a]).slice(0,4);
  const b=id=>{const a=sport0(id);return a?`<button class="spb" data-a="spGo" data-v="${id}">${ic(AIC(id))}<b>${spName(a)}</b></button>`:''};
  open_('Choose your sport',`<div class="stack"><input id="spq" placeholder="Search: walk, swim, padel" aria-label="Search for a sport">${fav.length?`<div data-cat><h3>Most practiced</h3><div class="spg">${fav.map(b).join('')}</div></div>`:''}${CATS.map(c=>`<div data-cat><h3>${c[0]}</h3><div class="spg">${c[1].map(b).join('')}</div></div>`).join('')}<div class="row"><button class="btn o" data-a="spOwn">${ic('plus')} Type my own sport</button><button class="btn o" data-a="addAct">Log a past activity</button></div></div>`)}
function openSp(a,k){const dt=today();V.date=dt;shut();try{AC??=new(window.AudioContext||window.webkitAudioContext)();AC.resume?.()}catch{}try{navigator.wakeLock?.request('screen').then(w=>{if(PL)WL=w;else w.release()}).catch(()=>{})}catch{}
  PL={sp:{id:a.id,n:spName(a),met:a.met,v:a.v},k,dt,tm:1,ph:'ready',acc:0,base:0,gt:'min',tgt:S.ui?.tg||30,km:0,kc:0,vk:SPD[a.id]||0,mute:S.ui?.mute};document.body.style.overflow='hidden';$('#ply').hidden=false;plR()}
function spTick(){const n=Date.now(),s=(n-PL.lt)/1000;PL.lt=n;if(PL.gp?.ok){const v=PL.gp.l&&n-PL.gp.l.t<20000?PL.gp.v:0;PL.gu=1;PL.kc+=metKcal(v>1?metSp(PL.sp.id,v):1.3,wNow(),s/60);return}if(PL.vk)PL.km+=PL.vk*s/3600;PL.kc+=metKcal(PL.vk?metSp(PL.sp.id,PL.vk):PL.sp.met,wNow(),s/60)}
const LKEY='fz-live';function live(){try{if(!PL?.sp||PL.ph==='sum')localStorage.removeItem(LKEY);else if(PL.acc||PL.ph==='work')localStorage.setItem(LKEY,JSON.stringify({pid,at:Date.now(),on:PL.ph==='work',sp:PL.sp,k:PL.k,dt:PL.dt,acc:PL.acc+(PL.ph==='work'?(Date.now()-PL.w0)/1000:0),km:PL.km,kc:PL.kc,vk:PL.vk,tgt:PL.tgt,gt:PL.gt}))}catch{}}
function liveCheck(){let j;try{j=JSON.parse(localStorage.getItem(LKEY)||'null')}catch{}if(!j||j.pid!==pid||PL)return;const gap=(Date.now()-j.at)/1000;if(gap>43200){try{localStorage.removeItem(LKEY)}catch{}return}
  liveCheck.j=j;open_('Unfinished activity',`<div class="stack"><p>${esc(j.sp.n)}, recorded ${mmss(j.acc)} before the page closed.</p>${j.on&&gap>20?`<button class="btn a" data-a="lvGo" data-v="1">Resume and count the time away (${mmss(gap)})</button>`:''}<button class="btn ${j.on&&gap>20?'o':'a'}" data-a="lvGo" data-v="0">Resume where it stopped</button><button class="btn o" data-a="lvEnd">Save it as it is</button><button class="btn d" data-a="lvDel">Delete it</button></div>`)}
function lvOpen(g){const j=liveCheck.j,gap=g?Math.min(18000,(Date.now()-j.at)/1000):0;shut();openSp({...j.sp},j.k);Object.assign(PL,{dt:j.dt,acc:j.acc+gap,km:j.km+(j.vk||0)*gap/3600,kc:j.kc+metKcal(j.vk?metSp(j.sp.id,j.vk):j.sp.met,wNow(),gap/60),vk:j.vk,tgt:j.tgt,gt:j.gt||'min'})}
function spFinish(){const A0=awards().filter(x=>x.ok).map(x=>x.id);if(PL.ph==='work'){spTick();PL.acc+=(Date.now()-PL.w0)/1000}const m=PL.acc/60;PL.sum={m:Math.max(1,Math.round(m)),k:Math.round(PL.kc)};PL.u=Date.now().toString(36);
  setDay(PL.dt,d=>{d.act=[...(d.act||[]).filter(a=>!PL.k||a.sp!==PL.k),{u:PL.u,id:PL.sp.id,n:PL.sp.n,min:PL.sum.m,v:PL.sp.v,k:PL.sum.k,...(PL.k?{sp:PL.k}:{}),...(PL.mc?.n?{stp:PL.mc.n}:{}),...(PL.km>.02?{km:+PL.km.toFixed(2),...(PL.gu?(r=>r?{rt:r}:{})(rtOf(PL.gp?.p||[])):{est:1})}:{})}]});PL.nw=awards().filter(x=>x.ok&&!A0.includes(x.id));PL.ph='sum';live();beep(660);setTimeout(()=>beep(990,.3),200);plR()}
function spHTML(head,foot){const a=PL.sp,ph=PL.ph,w=ph==='work',im=APIC[a.id]||(isRun(a.id)?'running':/^(vbrisk|walks|hike|nord)/.test(a.id)?'walking':0);
  if(ph==='sum'){const x=(D[PL.dt].act||[]).find(z=>z.u===PL.u)||{};return`<main class="mid"><div class="cup">${ic(AIC(a.id))}</div><h1>Well done${P().name?' , '+esc(first1(P().name)):''}</h1><p>${esc(a.n)}</p><div class="stt"><div><b>${N(x.min)}</b>min</div><div><b id="sk">${N(x.k)}</b>net kcal</div>${x.km?`<div><b id="skm">${N(x.km,2)}</b>km</div>`:''}</div>${nwH()}${isDist(a.id)?`<form class="row" data-s="spkm" style="width:100%;flex-wrap:nowrap;text-align:start"><label class="fl grow"><span>Actual distance (km)</span><input id="skmi" inputmode="decimal" value="${x.km?N(x.km,2):''}" style="color:var(--ink)"></label><button class="btn a" style="align-self:end">Update</button></form>`:''}<button class="btn a xl" data-a="plClose">${ic('check')} Done</button></main>`}
  return head(esc(a.n))+`<main class="mid">${im?`<div class="pim">${pic('img/a-'+im+'.webp','',1)}</div>`:`<div class="cup big2">${ic(AIC(a.id))}</div>`}<div class="clk num" id="pck">${mmss(secs())}</div><div class="liv"><div><b id="lk">${N(PL.kc)}</b>kcal burned</div>${PL.mc?`<div><b id="lst">${N(PL.mc.n)}</b>steps</div>`:''}${PL.vk?`<div><b id="lkm">${N(PL.km,2)}</b>${PL.gp?.ok?'km by GPS':'km estimated'}</div>`:''}</div>${mOK()&&FOOT(a.id)?`<button class="btn ${PL.mc?'a':'o'}" data-a="mot">${ic('shoe')} ${PL.mc?'Step counter is on':'Count my steps by motion'}</button>`:''}${gOK()&&isDist(a.id)&&PL.vk?`<button class="btn ${PL.gp?'a':'o'}" data-a="gps">${ic('shoe')} ${!PL.gp?'Track with GPS':PL.gp.ok?'GPS is on':'Searching for signal'}</button>${PL.gp?'<p class="sm mut">Keep the screen on while tracking.</p>':''}`:''}${PL.vk&&!PL.gp?`<div class="stps"><div class="stp"><span>Speed (km/h)</span><div><button data-a="spV" data-v="-0.5" aria-label="Slower">${ic('minus')}</button><b class="num" id="spv">${N(PL.vk,1)}</b><button data-a="spV" data-v="0.5" aria-label="Faster">${ic('plus')}</button></div></div></div>`:''}${!PL.acc&&!w?`<div class="seg">${Object.keys(GT).filter(k=>k!=='km'||PL.vk).map(k=>`<button data-a="spGt" data-v="${k}" aria-pressed="${PL.gt===k}">${GT[k][0]}</button>`).join('')}</div><div class="chips" style="justify-content:center">${GT[PL.gt][2].map(m=>`<button class="chip" data-a="spT" data-v="${m}" aria-pressed="${PL.tgt===m}">${N(m)}</button>`).join('')}</div>`:''}</main><div class="act">${w?'<button class="btn o xl" data-a="plPause">Pause</button>':`<button class="btn a xl" data-a="plGo">${ic('play')} ${PL.acc?'Continue':'Start'}</button>`}${PL.acc||w?`<button class="btn xl" data-a="plEnd">${ic('check')} Finish and save</button>`:''}</div>`+foot(PL.gt==='open'?'Open workout':`of a goal of ${N(PL.tgt)} ${GT[PL.gt][1]}`)}
 
function parseGPX(t){const x=new DOMParser().parseFromString(t,'application/xml');if(x.querySelector('parsererror'))throw 0;
  const p=[...x.getElementsByTagNameNS('*','trkpt')].map(e=>({a:+e.getAttribute('lat'),o:+e.getAttribute('lon'),e:parseFloat(e.getElementsByTagNameNS('*','ele')[0]?.textContent),t:Date.parse(e.getElementsByTagNameNS('*','time')[0]?.textContent)})).filter(q=>isFinite(q.a)&&isFinite(q.o)&&Math.abs(q.a)<=90);
  if(p.length<2||!isFinite(p[0].t)||!isFinite(p.at(-1).t))throw 0;const R=Math.PI/180,hv=(m,n)=>{const s=Math.sin((n.a-m.a)*R/2)**2+Math.cos(m.a*R)*Math.cos(n.a*R)*Math.sin((n.o-m.o)*R/2)**2;return 12742*Math.asin(Math.sqrt(s))};
  let km=0,mv=0,g=0,le=null,last=p[0];for(const q of p.slice(1)){const s=(q.t-last.t)/1000,d=hv(last,q);if(!(s>0)){continue}const v=d/s*3600;if(v>45){last=q;continue}km+=d;if(v>.8&&s<120)mv+=s;if(isFinite(q.e)){if(le==null)le=q.e;else if(q.e-le>3){g+=q.e-le;le=q.e}else if(le-q.e>3)le=q.e}last=q}
  const min=(mv||(p.at(-1).t-p[0].t)/1000)/60;if(km<.05||min<.5||min>1440)throw 0;const st=Math.ceil(p.length/70),z=p.filter((_,i)=>i%st===0||i===p.length-1),c=Math.cos(p[0].a*R),X=z.map(q=>q.o*c),Y=z.map(q=>-q.a),mx=Math.min(...X),my=Math.min(...Y),sc=96/Math.max(Math.max(...X)-mx,Math.max(...Y)-my,1e-9);
  return{km,min,g,d:iso(new Date(p[0].t)),rt:z.map((_,i)=>Math.round((X[i]-mx)*sc+2)+','+Math.round((Y[i]-my)*sc+2)).join(' ')}}
const rtSvg=r=>/^[\d, ]+$/.test(r||'')?`<svg viewBox="0 0 100 100" class="rt" role="img" aria-label="Route shape"><polyline points="${r}" fill="none" stroke="var(--m)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>`:'';
const actSub=a=>`${N(a.min)} min, ${N(a.k)} kcal${a.ne?`, ${N(a.ne)} exercises`:''}${a.km?`, ${N(a.km,2)} km${a.est?' estimated':''}${/^(walk|brisk|vbrisk|jog|run|hike)/.test(a.id)?', '+pace(a.km,a.min):''}`:''}${a.g>=5?`, climb ${N(a.g)} pm`:''}`;
const SACT={
 sport(){if(mode==='load')return;sportDlg()},spGo(v){const a=sport0(v);if(a)spInfo(a)},
 spSch(k){const x=(P().sports||[]).find(y=>y.k===k);if(x)openSp(x,k)},
 spOwn(){open_('Another sport',`<form class="stack" data-s="spown"><label class="fl"><span>Sport name</span><input id="on" maxlength="40"></label><label class="fl"><span>Intensity</span><select id="oi"><option value="3">Light: you can talk and sing easily</option><option value="5" selected>Moderate: you can talk but not sing</option><option value="8">Vigorous: only a few words</option></select></label><button class="btn a">${ic('play')} Next</button></form>`)},
 spV(v){if(PL.ph==='work')spTick();PL.vk=clamp(PL.vk+ +v,2,isRun(PL.sp.id)?20:9);$('#spv').textContent=N(PL.vk,1)},
 spGt(v){PL.gt=v;PL.tgt=GT[v][2][1]||0;plR()},
 spT(v){PL.tgt=+v;if(PL.gt==='min'){S.ui={...(S.ui||{}),tg:+v};save('main')}plR()},
 spNow(){openSp(spInfo.a)},spDay(v,b){const i=+v;spInfo.d=spInfo.d.includes(i)?spInfo.d.filter(x=>x!==i):[...spInfo.d,i];b.setAttribute('aria-pressed',spInfo.d.includes(i))},
 lvGo(v){lvOpen(v==='1')},lvEnd(){lvOpen(false);spFinish()},lvDel(){try{localStorage.removeItem(LKEY)}catch{}shut()}
};
async function gpx(f){try{if(f.size>25e6)throw 0;const r=parseGPX(await f.text()),v=r.km/(r.min/60),id=v>=12.9&&r.km>25||v>21?'bike':v>=7?'run':v>=5.6?'brisk':'walk',met=id==='bike'?7:metSp(id,v),a=sport0(id),d=r.d>today()?today():r.d;
  setDay(d,x=>{x.act=[...(x.act||[]),{u:Date.now().toString(36),id,n:id==='run'?'Run':id==='bike'?'Cycling':'Walk',min:Math.max(1,Math.round(r.min)),v:a.v,k:Math.round(metKcal(met,wNow(),r.min)),km:+r.km.toFixed(2),g:Math.round(r.g),rt:r.rt}]});V.date=d;V.move='day';shut();render(true);toast(`Added a route of ${N(r.km,2)} km`)}catch{toast('Could not read the route. We need a GPX file with points and times')}}

 
const GD={
walk:['Walk slowly for 3 to 5 minutes before speeding up.',['Keep your head up and look 5 meters ahead.','Bend your elbows and swing your arms with your steps.','Short quick steps are better than long ones.','Finish with three slow minutes and a calf stretch.'],'Choose a lit path, and avoid the heat between 11 and 4 in summer.','Comfortable shoes, water and light-colored clothes.'],
run:['5 to 10 minutes of brisk walking, then an easy jog.',['Land on mid-foot and close to your body.','Relax your shoulders and hands.','Beginners: one minute running then two walking, repeated 8 times.','Increase distance or time gradually from week to week.'],'Sharp pain in the knee or leg means stop and rest. Leave a day between runs at first.','Running shoes in good condition and water.'],
hike:['5 minutes walking on flat ground.',['Climb with short steps and a slight forward lean.','Descend slowly with a slight knee bend.','Place your whole foot on the step or rock.'],'Tell someone where you are, come down before sunset and stop if you feel dizzy.','Shoes with a firm grip, water and a hat.'],
swim:['Stretch your shoulders, then swim two easy lengths.',['Breathe out underwater and breathe in from the side.','Keep your body straight and hips near the surface.','Kick from the hip, not the knee.','Rest 20 to 30 seconds between lengths at first.'],'Do not swim alone, or straight after a large meal or when tired.','Goggles and drinking water, because you sweat in the pool too.'],
aqua:['Start with slow movements in chest-deep water.',['Keep your core tight.','Push the water with your whole palm or paddle.','Increase speed gradually to raise the intensity.'],'Wear a life jacket at sea and follow the weather and waves.','Sunscreen and water.'],
foot:['10 minutes: jog, then dynamic stretching, then short passes.',['Start at half effort for the first 5 minutes.','Bend your knees when changing direction and landing.','Rotate positions and take a short break every 10 to 15 minutes.'],'Stop if you twist an ankle or knee, and do not play through pain.','Shoes that suit the surface, shin guards and water.'],
racket:['5 minutes of side steps and light shoulder and wrist circles.',['Stand on the balls of your feet with knees bent.','Move your feet to the ball instead of reaching.','Hit by turning your torso, not just your wrist.','In padel, stay close to your partner and move together.'],'Relax your grip between shots to protect the elbow, and watch the ball in doubles to protect your eyes.','A racket of suitable weight, court shoes and water.'],
court:['5 to 10 minutes of jogging, light jumps and dynamic stretching.',['Land on both feet with knees bent.','Stay low on defense.','Take short breaks between periods.'],'Remove rings and watches, and stop if your ankle or finger hurts.','Court shoes with side support and water.'],
bike:['5 minutes at light resistance.',['Set the seat so your knee stays slightly bent at the bottom.','Keep a smooth, steady cadence.','Keep your back straight and shoulders relaxed.'],'Always wear a helmet outdoors and use lights at night.','Helmet and water.'],
mach:['5 minutes at the lightest resistance.',['Stand or sit tall without leaning on the handles.','On the rower, push with the legs, then pull with the back, then the arms.','Raise resistance or speed every two minutes until you reach the right effort.'],'Use the safety clip and slow down gradually before stepping off.','Towel and water.'],
str:['5 minutes of general movement, then a light set of each exercise.',['Choose a weight that leaves two or three reps in reserve.','Control the lowering more than the lift.','Breathe out on the effort and do not hold your breath.','Leave a day before training the same muscle again.'],'Stop at sharp pain, and ask for a spotter with heavy weights.','Stable shoes, towel and water.'],
jump:['3 minutes of marching in place and calf raises.',['Jump low on the balls of your feet.','Keep elbows close and turn from the wrists.','Beginners: 20 seconds of work then 40 of rest.'],'Avoid jumping with a knee or lower back injury, and choose a soft surface.','Shoes with a cushioned sole.'],
fight:['10 minutes: footwork and dynamic shoulder and hip stretches.',['Technique before power.','Keep your wrist straight when striking.','Bring your hands back to guard your face after each move.'],'Do not spar without a coach and protection, and stop at once after a blow to the head.','Gloves, wraps and a mouthguard.'],
flex:['Two minutes of calm breathing and light movement.',['Enter each pose slowly and stop at a comfortable stretch.','Hold 20 to 30 seconds and breathe.','Do not bounce or press on the joint.'],'Tension is fine, pain is not.','A mat and comfortable clothes.'],
dance:['5 minutes of light steps.',['Start with simple steps, then add the arms.','Land softly on your feet.','Slow the pace if you cannot talk.'],'Clear the space around you and avoid slippery floors.','Sports shoes and water.'],
horse:['5 minutes of hip and leg stretches.',['Sit tall with heels down.','Hold the reins gently.','Start at a walk, then trot.'],'A helmet is essential, and do not ride alone at first.','A helmet and shoes with a small heel.'],
gen:['5 to 10 minutes of light movement similar to your sport.',['Start at half effort and build up gradually.','Watch yourself: at moderate effort you can talk but not sing.','Finish with five easy minutes.'],'Stop if you feel sharp pain or dizziness.','Suitable clothes and water.']};
const GID=id=>/^(walk|brisk|vbrisk|nord)/.test(id)?'walk':/^(jog|run)/.test(id)?'run':/^(hike|stairs|climb)/.test(id)?'hike':/^swim/.test(id)?'swim':/^(water|kayak|snork)/.test(id)?'aqua':/^foot/.test(id)?'foot':/^(padel|ten|squash|bad|tt)/.test(id)?'racket':/^(bask|vol|beach|hand)/.test(id)?'court':id==='bike'||id==='bikel'?'bike':/^(bikes|ell|row|stairm)/.test(id)?'mach':/^(res|circ|cali|hiit)/.test(id)?'str':id==='rope'?'jump':/^(box|mart|kick)/.test(id)?'fight':/^(yoga|pil|str)/.test(id)?'flex':/^(aero|dance)/.test(id)?'dance':id==='horse'?'horse':'gen';

function spInfo(a){const g=GD[a.id==='stairm'?'mach':GID(a.id)],p=P(),n=spName(a),mine=(p.sports||[]).filter(x=>x.id===a.id&&x.n===n),im=APIC[a.id]||(isRun(a.id)?'running':GID(a.id)==='walk'?'walking':0),fl=[];spInfo.a=a;spInfo.d=mine.map(x=>x.day);
  open_(n,`<div class="stack">${im?`<div style="max-width:210px;margin:auto;width:100%">${pic('img/a-'+im+'.webp',n,1)}</div>`:`<div class="cup" style="margin:auto;width:104px;height:104px">${ic(AIC(a.id))}</div>`}<p style="text-align:center">About <b class="num">${N(metKcal(a.met,wNow(),30))}</b> net kcal in 30 minutes for your weight</p><button class="btn a xl" data-a="spNow">${ic('play')} Start now</button>
  <h3>Warm-up</h3><p>${g[0]}</p><h3>Method</h3><ol class="ol">${g[1].map(x=>`<li>${dig(x)}</li>`).join('')}</ol><h3>Your safety</h3><p>${g[2]}</p>${fl.length?`<div class="alert sm">${flagT(fl)}</div>`:''}<h3>What you need</h3><p>${g[3]}</p>
  <form class="pan m stack" data-s="spsch"><h3>Do you do it regularly?</h3><p class="sm">Choose its days to add it to your schedule and calorie needs.</p><div class="chips" id="sdd">${DOW.map((d,i)=>`<button type="button" class="chip" data-a="spDay" data-v="${i}" aria-pressed="${spInfo.d.includes(i)}">${d}</button>`).join('')}</div><div class="grid" style="--c:120px"><label class="fl"><span>Duration (minutes)</span><input id="sdm" inputmode="numeric" value="${mine[0]?.min||45}"></label><label class="fl"><span>Time</span><input type="time" id="sdt" value="${mine[0]?.at||p.trainT||'17:00'}"></label></div><button class="btn">${mine.length?'Save change':'Add to my schedule'}</button></form></div>`)}
 
const MOV=()=>{const o=[];for(const d of Object.keys(D).sort()){if(d>today())continue;const x=D[d];if(!x)continue;if(x.wo?.done)o.push({d,n:ttl(x.se||{t:'F'}),min:x.wo.min||0,k:x.wo.k||0,i:x.se?.t==='walk'?'shoe':'move',w:1});(x.act||[]).forEach(a=>o.push({...a,d,i:AIC(a.id)}))}return o};
function logHTML(){const l=MOV().reverse();if(!l.length)return'<section class="stack"><h2>Exercise log</h2><p>Start a workout or sport and it will appear here with time, calories and distance.</p></section>';const m={};l.forEach(a=>(m[a.d.slice(0,7)]??=[]).push(a));
  return Object.entries(m).slice(0,12).map(([k,a])=>`<section class="stack" style="--g:8px"><div class="row sp"><h2>${fd(k+'-01',{month:'long',year:'numeric'})}</h2><span class="mut sm">${N(a.length)} times, ${N(sum(a.map(x=>x.min)))} min, ${N(sum(a.map(x=>x.k||0)))} kcal</span></div>${a.slice(0,60).map(x=>`<div class="fd"><span><b>${ic(x.i)} ${esc(x.n)}</b><br><span class="mut sm">${fd(x.d,{weekday:'long',day:'numeric',month:'short'})}, ${actSub(x)}</span></span>${rtSvg(x.rt)}</div>`).join('')}</section>`).join('')}
const movedDay=d=>aMin(D[d])>=10;
function streakMax(ok){let b=0,c=0,p=null;for(const d of Object.keys(D).sort()){if(d>today())break;if(!ok(d)){c=0;p=null;continue}c=p&&diffD(p,d)===1?c+1:1;p=d;b=Math.max(b,c)}return b}
function awards(){const l=MOV(),n=l.length,wk={},foot=l.filter(a=>/^(walk|brisk|vbrisk|jog|run|hike|nord)/.test(a.id||'')&&a.km&&!a.est),far=Math.max(0,...foot.map(a=>a.km)),sports=new Set(l.filter(a=>!a.w).map(a=>a.n)).size;
  Object.keys(D).forEach(d=>{if(d<=today()){const w=addD(d,-toD(d).getDay());wk[w]=(wk[w]||0)+aerMin(D[d])}});const bw=Math.max(0,...Object.values(wk)),need=P().sleepH*60-30;
  const A=(id,nm,ds,ico,v,t)=>({id,nm,ds,ico,v,t,ok:v>=t});
  return[A('f1','First step','First workout or sport','shoe',n,1),A('n10','Ten workouts','10 times of any activity','move',n,10),A('n50','Fifty workouts','50 times of any activity','medal',n,50),A('n100','Club 100','100 times of any activity','medal',n,100),A('s7','Week streak','10 minutes of activity every day for 7 days','timer',streakMax(movedDay),7),A('s30','Month streak','10 minutes of activity every day for 30 days','timer',streakMax(movedDay),30),A('w150','Active week','150 cardio minutes in a week','heart',bw,150),A('k5','Five kilometers','In one walk or run with actual distance','shoe',far,5),A('k10','Ten kilometers','In one walk or run with actual distance','shoe',far,10),A('v5','Multi-sport','5 different sports','ball',sports,5),A('sl7','Regular sleep','7 nights in a row within your goal','sleep',streakMax(d=>slp(D[d])>=need),7),A('wt7','Water week','Drinks goal 7 days in a row','drop',streakMax(d=>(D[d]?.water||0)>=(D[d]?.T?.water||2000)),7)]}
function awardHTML(){const a=awards(),l=MOV(),top=(f,g=x=>x)=>{const z=g===0?l:l.filter(x=>f(x)>0);return z.length?z.reduce((p,q)=>f(q)>f(p)?q:p):null},R=[['Longest duration',top(x=>x.min),x=>N(x.min)+' min','timer'],['Most calories',top(x=>x.k||0),x=>N(x.k)+' kcal','heart'],['Farthest distance',top(x=>x.est?0:x.km||0),x=>N(x.km,2)+' km','shoe']].filter(r=>r[1]);
  return`<section class="stack"><h2>${ic('medal')} Awards <span class="mut sm">${N(a.filter(x=>x.ok).length)} of ${N(a.length)}</span></h2><div class="aws">${[...a].sort((x,y)=>y.ok-x.ok).map(x=>`<div class="${x.ok?'ok':''}"><span class="awi">${ic(x.ico)}</span><b>${x.nm}</b><span class="sm">${dig(x.ds)}</span>${x.ok?'':`<div class="bar" style="--c1:var(--m);width:100%"><i style="width:${clamp(x.v/x.t*100,0,100)}%"></i></div><span class="sm mut">${N(x.v,1)} / ${N(x.t)}</span>`}</div>`).join('')}</div></section>${R.length?`<section class="stack"><h2>Your personal records</h2><div class="grid" style="--c:180px">${R.map(r=>`<div class="pan m"><p>${ic(r[3])} ${r[0]}</p><p class="big">${r[2](r[1])}</p><p class="sm">${esc(r[1].n)}, ${short(r[1].d)}</p></div>`).join('')}</div></section>`:''}`}
function trendHTML(){const t=today(),rg=(a,b)=>Array.from({length:a-b},(_,i)=>D[addD(t,-(b+1+i))]),A=rg(28,0),B=rg(112,28),cnt=x=>x.filter(hasData).length,ready=cnt(A)>=10&&cnt(B)>=14;
  const av=(x,f)=>avg(x.map(d=>d?f(d):null).filter(v=>v!=null&&v>0)),perDay=(x,f)=>{const n=cnt(x);return n?sum(x.map(d=>d?f(d):0))/n:null};
  const L=[['Activity','minutes a day',perDay(A,aMin),perDay(B,aMin),0,'move'],['Steps','steps a day',av(A,d=>stOf(d)||null),av(B,d=>stOf(d)||null),0,'shoe'],['Activity calories','kcal a day',perDay(A,d=>burn(d).t),perDay(B,d=>burn(d).t),0,'fire'],['Sleep','hours',av(A,d=>slp(d)/60||null),av(B,d=>slp(d)/60||null),1,'sleep'],['Protein','g a day',av(A,d=>eaten(d).p||null),av(B,d=>eaten(d).p||null),0,'food'],['Water','ml a day',av(A,d=>d.water||null),av(B,d=>d.water||null),0,'drop']];
  return`<section class="stack"><h2>${ic('prog')} Trends</h2>${ready?`<p class="mut sm">Average of the last 28 days against the twelve weeks before.</p>${L.filter(x=>x[2]!=null&&x[3]!=null).map(x=>{const d=x[2]-x[3],s=Math.abs(d)<x[3]*.04?0:Math.sign(d);return`<div class="fd"><span><b>${ic(x[5])} ${x[0]}</b><br><span class="mut sm">${N(x[2],x[4])} ${x[1]}, was ${N(x[3],x[4])}</span></span><b class="trd ${s>0?'u':s<0?'d':''}">${s>0?'Rising':s<0?'Falling':'Steady'}</b></div>`}).join('')}`:'<p>Trends appear after about six weeks of logging and compare your last month with the time before.</p>'}</section>`}

 
const FOOT=id=>/^(walk|walks|brisk|vbrisk|jogw|jog|run|hike|nord)$/.test(id),sgoal=()=>S.sg||7000;
 
const stEst=d=>Math.round(sum((d?.act||[]).filter(a=>FOOT(a.id)).map(a=>{const len=(P().h||170)/100*(isRun(a.id)?.6:.414);if(a.stp)return a.stp;return a.km?a.km*1000/len:a.min*(isRun(a.id)?155:100)}))/10)*10;
const stOf=d=>Math.max(d?.st||0,stEst(d));
 
const burn=(d,w)=>{const a=kOut(d),s=Math.round(metKcal(3,w||wNow(),Math.max(0,stOf(d)-stEst(d))/100));return{a,s,t:a+s}};
const ring=(v,c,i)=>{const C=2*Math.PI*42,p=clamp(v,0,1);return`<svg class="rg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="color-mix(in srgb,${c} 22%,transparent)" stroke-width="11"/>${p?`<circle cx="50" cy="50" r="42" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p)}" transform="rotate(-90 50 50)"/>`:''}<g transform="translate(30 30) scale(1.67)" fill="currentColor">${DUO[i]}</g></svg>`};
function stCards(dt){const d=D[dt]||{},n=stOf(d),g=sgoal(),b=burn(d),ex=TT(dt).exK||0,fut=dt>today(),est=n>0&&!(d.st>=n);
 return`<section class="sec bare"><div class="grid stg"><div class="pan m stc">${ring(n/g,'var(--m)','shoe')}<div><p>Steps</p><p class="big">${N(n)}</p><p class="sm">${n>=g?'Goal reached':`of ${N(g)}, ${N(n/g*100)}%`}${est?', estimated from your walks':''}</p></div>${fut?'':`<button class="btn" data-a="steps">${d.st?'Update':'Log'} Steps</button>`}</div><div class="pan f stc">${ring(ex?b.t/ex:b.t/300,'var(--f)','fire')}<div><p>Calories burned</p><p class="big">${N(b.t)} <span class="sm">kcal</span></p><p class="sm">${b.t?`exercises ${N(b.a)}, steps ${N(b.s)}`:'Log an activity to start'}</p></div><button class="btn o" data-a="burnI">Details</button></div></div></section>`}
const STA={steps(){const dt=V.date>today()?today():V.date,d=D[dt]||{};open_('Steps: '+(dt===today()?'Today':fd(dt)),`<form class="stack" data-s="steps">${dt===today()?stepX():''}<label class="fl"><span>Your total steps so far</span><input id="sti" inputmode="numeric" value="${d.st||''}" placeholder="Example: 5400"></label><p class="sm mut">Copy the number from your phone’s health app or your watch. Enter the total, not the increase.</p><label class="fl"><span>Your daily goal</span><select id="stg">${[4000,5000,6000,7000,8000,10000,12000].map(x=>`<option value="${x}" ${sgoal()===x?'selected':''}>${N(x)} steps</option>`).join('')}</select></label><button class="btn a">Save</button></form>`)},
 burnI(){const dt=V.date,d=D[dt]||{},b=burn(d),T=TT(dt),isT=dt===today(),f=isT?hm(nowHM())/1440:dt<today()?1:0,r=Math.round((T.bmr||0)*f);open_('Calories burned',`<div class="stack"><table><tbody>${[['Workouts and sports',b.a],['Steps outside workouts',b.s],[isT?'Basal metabolism up to this hour':'Basal metabolism',r]].map(x=>`<tr><td>${x[0]}</td><td class="num" style="text-align:end">${N(x[1])}</td></tr>`).join('')}<tr><td><b>Estimated total</b></td><td class="num" style="text-align:end">${N(b.t+r)}</td></tr></tbody></table><p class="sm mut">Walks and runs you timed are not counted again as steps. We do not add these calories to your food goal, because it already includes your usual movement and scheduled exercise. All numbers are estimates.</p></div>`)}};

 
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n));
let bioOK=false;if(WEB&&window.PublicKeyCredential)PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable?.().then(x=>{bioOK=!!x;if(bioOK&&scr==='pick')render(true)}).catch(()=>{});
const bioAcc=()=>people().filter(([,x])=>x.S.pin&&x.S.bio);
const bioBtn=()=>bioOK&&bioAcc().length?`<button class="btn a" data-a="bioIn">${ic('finger')} Fingerprint or face sign-in</button>`:'';
const bioSet=()=>WEB&&bioOK&&mode==='local'?`<section class="stack"><div class="row sp"><h2>Fingerprint or face sign-in</h2><button class="sw" role="switch" aria-checked="${!!S.bio}" aria-label="Fingerprint or face sign-in" data-a="bioT"><i></i></button></div><p class="sm mut">Your phone checks your fingerprint or face and does not send it to the platform. The PIN remains as a fallback.</p></section>`:'';
 
function stepN(v){let s=String(v??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s\u200e\u200f]/g,'');if(/^\d{1,3}([,٬.,]\d{3})+$/.test(s))s=s.replace(/\D/g,'');else s=s.replace(/[٫,]/g,'.');const n=Math.round(parseFloat((/^\d+(\.\d+)?/.exec(s)||[])[0]));return n>=0&&n<=100000?n:null}
function stepPut(n){const t=today(),g=sgoal(),was=stOf(D[t]);setDay(t,d=>{d.st=Math.max(n,d.st||0)});render(true);toast(n>=g&&was<g?'Well done, you reached your step goal':`Your steps today: ${N(stOf(D[t]))}`)}
let stPend=null;try{const j=JSON.parse(sessionStorage.getItem('fz-sp')||'null');if(j?.d===today())stPend=j.n}catch{}
function stHash(){const m=/^#st=([^&]+)/.exec(location.hash);if(!m)return false;let n=null;try{n=stepN(decodeURIComponent(m[1]))}catch{}history.replaceState(null,'',location.pathname+location.search);if(n!=null){stPend=n;try{sessionStorage.setItem('fz-sp',JSON.stringify({d:today(),n}))}catch{}stApply()}return true}
function stApply(){if(stPend==null||scr!=='app'||!S.p||mode==='demo'||needC(S))return;const n=stPend;stPend=null;try{sessionStorage.removeItem('fz-sp')}catch{}stepPut(n)}
if(WEB)stHash();
const stepX=()=>WEB?`<div class="pan w stack" style="--g:10px"><h3>Your full day of steps from iPhone</h3><p class="sm">Your phone counts your steps while the platform is closed. Run the shortcut, then tap the button.</p><button type="button" class="btn a" data-a="stPaste">Paste my phone’s steps</button><button type="button" class="btn o" data-a="stHow">How do I set up the shortcut?</button></div>`:'';
 
const mOK=()=>WEB&&'DeviceMotionEvent'in window;let mOn=false;const MS={g:9.81,s:0,up:false,last:0,run:0,seen:0};
function onMot(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;if(!PL?.mc||PL.ph!=='work')return;MS.seen=Date.now();const m=Math.hypot(a.x,a.y,a.z);MS.g+=(m-MS.g)*.02;MS.s+=((m-MS.g)-MS.s)*.35;const t=e.timeStamp||performance.now();
 if(!MS.up&&MS.s>.9){MS.up=true;const dt=t-MS.last;if(dt<270)return;MS.last=t;if(dt>1600)MS.run=1;else{MS.run++;if(MS.run===4)PL.mc.n+=4;else if(MS.run>4)PL.mc.n++}const q=$('#lst');if(q)q.textContent=N(PL.mc.n)}else if(MS.up&&MS.s<.2)MS.up=false}
function motOff(){if(mOn){removeEventListener('devicemotion',onMot);mOn=false}}
async function motGo(){try{if(DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=='granted')return toast('Motion sensor not allowed')}catch{return toast('Could not start the motion sensor')}if(!PL)return;Object.assign(MS,{g:9.81,s:0,up:false,last:0,run:0});PL.mc={n:PL.mc?.n||0};if(!mOn){addEventListener('devicemotion',onMot);mOn=true}plR()}
setInterval(()=>{if(mOn&&(!PL||PL.ph==='sum'))motOff()},1000);
const DACT={stPaste(){(navigator.clipboard?.readText?navigator.clipboard.readText():Promise.reject()).then(x=>{const n=stepN(x);if(n==null)return toast('No number found on the clipboard. Run the shortcut first');shut();stepPut(n)}).catch(()=>toast('Your phone did not allow pasting. Type the number in the box'))},
 stHow(){open_('iPhone steps shortcut',`<div class="stack"><p>Set it up once in the Shortcuts app:</p><ol class="ol"><li>Tap + to create a new shortcut.</li><li>Add Find Health Samples. Choose the type Steps and Start Date is today.</li><li>Add Calculate Statistics and choose Sum.</li><li>Add Copy to Clipboard.</li><li>Name it My Steps, add it to the Home Screen and allow it to read steps.</li></ol><p>Then run My Steps, open the platform and tap Paste my phone’s steps.</p><details><summary>Automatic transfer if you open the platform in Safari</summary><div><p class="sm">Instead of copying, add Open URLs and enter this link followed by the sum:</p><p class="sm"><bdi dir="ltr" style="word-break:break-all;user-select:all">${esc(location.origin+location.pathname)}#st=</bdi></p><p class="sm">The platform’s Home Screen icon keeps a separate log from Safari, so use the copy method if you open it from the icon.</p></div></details><p class="sm mut">Android has no similar method from the browser, so copy the number from your health app by hand. Action names may differ slightly by phone version.</p></div>`)},
 mot(){if(PL.mc){motOff();PL.mc=null;plR()}else motGo()},
 async bioT(){if(S.bio){delete S.bio;save('main');render(true);return toast('Fingerprint sign-in turned off')}
  try{const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Fitness Zone Track'},user:{id:rnd(16),name:P().name||'FZT',displayName:P().name||'FZT'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,attestation:'none'}});S.bio=b64(c.rawId);save('main');render(true);toast('You can now sign in with your fingerprint or face')}catch{toast('Fingerprint setup was not completed')}},
 async bioIn(){const l=bioAcc();try{const c=await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:l.map(([,x])=>({type:'public-key',id:ub64(x.S.bio),transports:['internal']})),userVerification:'required',timeout:60000}}),id=b64(c.rawId),x=l.find(([,y])=>y.S.bio===id);if(!x||!(new Uint8Array(c.response.authenticatorData)[32]&4))throw 0;tries=0;openP(x[0])}catch{toast('Verification was not completed. Use your PIN')}}};

 
const NK=[['wo','Exercise','move'],['sport','Scheduled sports','ball'],['meal','Meals','food'],['water','Drinking water','drop'],['weigh','Weighing in','scale'],['sleep','Sleep','sleep']];
const nt=()=>({on:true,snd:true,lead:0,wo:true,sport:true,meal:true,water:false,weigh:true,sleep:true,...(S.nt||{})});
 
function ntPlan(date){const p=P(),s=sleepPlan(p,date),h=held(),w0=hm(s.wake),ab=t=>{const m=hm(t);return m<w0?m+1440:m},o=[],add=(k,id,n,t,go)=>o.push({k,id,n,m:typeof t==='number'?t:ab(t),go});
 add('weigh','weigh','Time to weigh in',w0+5,'today');
 if(!h){const mt=mealTimes(p,date);mealSlots(p).forEach((x,i)=>add('meal','meal'+i,'Time for '+x.n,mt[i],'food'));const ss=sess(date);if(ss.t!=='walk'||ss.min)add('wo','wo','Workout time: '+WT[ss.t],p.trainT||'17:00','move');(buildWeek(p)[toD(date).getDay()].sp||[]).forEach(x=>add('sport','sp'+x.k,'Time for '+x.n,x.at||p.trainT||'17:00','move'))}
 const bed=ab(s.bed);for(let m=w0+120,i=0;m<=bed-120;m+=150,i++)add('water','water'+i,'Drink a cup of water',m,'today');
 add('sleep','sleep','Bedtime',bed,'sleep');return o.sort((a,b)=>a.m-b.m)}
const ntDone=(e,date)=>{const d=D[date]||{};return e.k==='weigh'?!!d.w:e.k==='wo'?!!d.wo?.done:e.k==='meal'?(d.food||[]).some(f=>'meal'+f.s===e.id):e.k==='sport'?(d.act||[]).some(a=>'sp'+a.sp===e.id):e.k==='water'?(d.water||0)>=TT(date).water:false};
let ntF={},ntS=null,ntQ=null;try{ntF=JSON.parse(localStorage.getItem('fz-nt')||'{}')}catch{}
const ntMark=k=>{ntF[k]=1;const t=addD(today(),-2);for(const x in ntF)if(x.split('|')[1]<t)delete ntF[x];try{localStorage.setItem('fz-nt',JSON.stringify(ntF))}catch{}};
const ntReady=()=>scr==='app'&&S.p&&mode!=='demo'&&!needC(S)&&nt().on;
function ntTick(){if(!ntReady())return;const c=nt(),now=Date.now();if(ntS&&now>=ntS.at){const e=ntS.e;ntS=null;return ntShow(e)}
 let best=null;for(const date of[addD(today(),-1),today()]){const t0=new Date(toD(date)).setHours(0,0,0,0);for(const e of ntPlan(date)){if(!c[e.k])continue;const k=pid+'|'+date+'|'+e.id,due=t0+(e.m-c.lead)*6e4;if(now<due||ntF[k])continue;ntMark(k);if(now-due<=20*6e4&&!ntDone(e,date))best=e}}
 if(best)ntShow(best)}
function ntShow(e){const c=nt(),b=$('#ntf'),n=isF()?femT(e.n):e.n;ntQ=e;
 b.innerHTML=`<span class="nti">${ic(NK.find(x=>x[0]===e.k)[2])}</span><div class="grow"><b>${esc(n)}</b><div class="row" style="gap:8px"><button data-a="ntGo">Open</button><button data-a="ntZ">In 10 minutes</button></div></div><button class="ib" data-a="ntX" aria-label="Close notification">${ic('x')}</button>`;b.hidden=false;clearTimeout(ntShow.t);ntShow.t=setTimeout(()=>{b.hidden=true},12000);nbBadge();
 if(c.snd&&!PL){try{AC?.resume?.()}catch{}beep(880,.2);setTimeout(()=>beep(1180,.3),220)}try{navigator.vibrate?.([200,100,200])}catch{}
 if(WEB&&document.hidden&&'Notification'in window&&Notification.permission==='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('Fitness Zone Track',{body:n,icon:'icon-192.png',badge:'icon-192.png',tag:e.id,dir:'rtl',lang:'ar',data:'#'+e.go})).catch(()=>{})}
 
const nbK=()=>'fz-ns|'+pid,nbGet=()=>{try{return JSON.parse(localStorage.getItem(nbK())||'{}')}catch{return{}}},nbSet=o=>{try{localStorage.setItem(nbK(),JSON.stringify({...nbGet(),...o}))}catch{}};
function nbList(){if(!ntReady())return{past:[]};const c=nt(),now=Date.now(),cl=nbGet().clr||0,born=Date.parse(S.cons?.data?.at||0)||0,past=[];for(const date of[addD(today(),-1),today()]){const t0=new Date(toD(date)).setHours(0,0,0,0);for(const e of ntPlan(date)){if(!c[e.k])continue;const at=t0+(e.m-c.lead)*6e4,x={...e,at,date,done:ntDone(e,date),e0:e.m-c.lead};if(at<=now){if(at>cl&&at>born)past.push(x)}}}return{past:past.sort((a,b)=>b.at-a.at)}}
const nbNew=()=>{const s=nbGet().seen||0;return nbList().past.filter(x=>x.at>s&&!x.done).length};
function nbBadge(){const b=$('#acts .bel');if(!b)return;const n=nbNew();b.dataset.n=n>9?'+9':n||'';b.classList.toggle('has',n>0)}
const NBT={meal:'Tap to log what you ate',move:'Tap to open the workout'};
function nbOpen(){const l=nbList().past,s=nbGet().seen||0,row=x=>`<button class="fd nbr ${x.at>s&&!x.done?'new':''}" data-a="nbGo" data-v="${x.go}"><span class="nti">${ic(NK.find(y=>y[0]===x.k)[2])}</span><span class="grow"><b>${esc(isF()?femT(x.n):x.n)}</b><span class="sm mut">${x.done?'Done, well done':x.go==='food'?NBT.meal:x.go==='move'?NBT.move:'Tap to open'}</span><span class="sm mut">${x.date!==today()?'Yesterday, ':''}${T12(mh(Math.max(0,x.e0)))}</span></span>${x.done?ic('check'):''}</button>`;
 open_('Notifications',l.length?`<div class="stack"><div>${l.map(row).join('')}</div><button class="btn o" data-a="nbClr" style="justify-self:start">Clear messages</button></div>`:`<div class="nbe">${ic('bell')}<p>No messages</p></div>`);nbSet({seen:Date.now()});nbBadge()}
const ntHTML=()=>{const c=nt(),sys=WEB&&'Notification'in window?Notification.permission:null,sw=(k,l,s='')=>`<button class="chip" data-a="ntSet" data-k="${k}" aria-pressed="${!!c[k]}">${l}${s?`<small>${s}</small>`:''}</button>`;
 return`<section class="stack" id="nts"><div class="row sp"><h2>Notifications</h2><button class="sw" role="switch" aria-checked="${c.on}" aria-label="Turn notifications on or off" data-a="ntSet" data-k="on"><i></i></button></div>${c.on?`<p>Choose what to be reminded about.</p><div class="chips">${NK.map(x=>sw(x[0],x[1])).join('')}${sw('snd','Notification sound')}</div><label class="fl" style="max-width:320px"><span>When should we remind you?</span><select id="ntl" data-c1="lead">${[0,5,10,15,30].map(x=>`<option value="${x}" ${c.lead===x?'selected':''}>${x?'Before the time by '+N(x)+' min':'At the exact time'}</option>`).join('')}</select></label>${held()?'<p class="sm mut">Meal and exercise reminders are paused along with personalization.</p>':''}<div class="row"><button class="btn o" data-a="ntTest">Try a notification</button>${sys==='default'?'<button class="btn" data-a="ntAsk">Allow device notifications</button>':''}</div>
 <h3>When the platform is closed</h3><p>Notifications inside the platform work while it is open. To get them on your lock screen when it is closed, add your times to your phone calendar once.</p><button class="btn a" data-a="ics" style="justify-self:start">Add times to phone calendar</button><p class="sm mut">Put them in a new calendar named Fitness Zone Track. To stop them later, delete that calendar from your phone. If you change your times, delete it and add the file again.</p>`:`<p>Notifications are off. If you added the times to your phone calendar, delete the Fitness Zone Track calendar there too.</p>`}</section>`};
const NACT={nbOpen,nbGo(v){shut();V.date=today();if(v==='move')V.move='day';if(v==='food')V.food='day';go(v)},nbClr(){nbSet({clr:Date.now()});nbOpen()},ntX(){$('#ntf').hidden=true},ntGo(){$('#ntf').hidden=true;if(PL)return toast('Finish the current exercise first');V.date=today();if(ntQ.go==='move')V.move='day';if(ntQ.go==='food')V.food='day';go(ntQ.go)},ntZ(){ntS={at:Date.now()+6e5,e:ntQ};$('#ntf').hidden=true;toast('We will remind you in 10 minutes')},
 ntSet(v,b){if(mode==='demo')return toast('Available in real accounts');const c=nt();c[b.dataset.k]=!c[b.dataset.k];S.nt=c;if(!c.on){$('#ntf').hidden=true;ntS=null}save('main');render(true);if(b.dataset.k==='on')toast(c.on?'Notifications are on':'Notifications turned off')},
 ntTest(){ntShow({k:'wo',id:'test',n:'This is an example of a workout reminder',go:'move'})},
 ntAsk(){Notification.requestPermission().then(r=>{render(true);toast(r==='granted'?'Device notifications allowed':'Not allowed. You can change this in your phone settings')})}};
document.addEventListener('pointerdown',()=>{try{AC??=new(window.AudioContext||window.webkitAudioContext)()}catch{}},{once:true});
setInterval(()=>{try{ntTick();nbBadge()}catch{}},15000);addEventListener('visibilitychange',()=>{if(!document.hidden)try{ntTick()}catch{}});
 
function ics(){const c=nt(),t=today(),st=new Date().toISOString().replace(/[-:]|\.\d+/g,''),BY=['SU','MO','TU','WE','TH','FR','SA'],g={},cl=n=>n.replace(/[\\;,\n]/g,' ');
 for(let i=0;i<7;i++){const d=addD(t,i);for(const e of ntPlan(d)){if(!c[e.k])continue;const dd=addD(d,Math.floor(e.m/1440)),tm=mh(e.m);(g[e.k+e.n+tm]??={n:e.n,tm,first:dd,days:[]}).days.push(BY[toD(dd).getDay()])}}
 return'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Fitness Zone Track//AR\r\nCALSCALE:GREGORIAN\r\nMETHOD:PUBLISH\r\nX-WR-CALNAME:Fitness Zone Track\r\n'+Object.values(g).map((e,i)=>`BEGIN:VEVENT\r\nUID:fz-${i}-${e.tm.replace(':','')}@fitness-zone\r\nDTSTAMP:${st}\r\nDTSTART:${e.first.replace(/-/g,'')}T${e.tm.replace(':','')}00\r\nDURATION:PT10M\r\nTRANSP:TRANSPARENT\r\nRRULE:FREQ=WEEKLY;BYDAY=${[...new Set(e.days)].join(',')}\r\nSUMMARY:${cl(isF()?femT(e.n):e.n)}\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:${cl(e.n)}\r\nTRIGGER:-PT${c.lead}M\r\nEND:VALARM\r\nEND:VEVENT`).join('\r\n')+'\r\nEND:VCALENDAR\r\n'}

 
const gOK=()=>WEB&&'geolocation'in navigator;let gW=null;
const hvK=(m,n)=>{const R=Math.PI/180,s=Math.sin((n.a-m.a)*R/2)**2+Math.cos(m.a*R)*Math.cos(n.a*R)*Math.sin((n.o-m.o)*R/2)**2;return 12742*Math.asin(Math.sqrt(s))};
function rtOf(p){if(p.length<3)return null;const st=Math.ceil(p.length/70),z=p.filter((_,i)=>i%st===0||i===p.length-1),c=Math.cos(p[0].a*Math.PI/180),X=z.map(q=>q.o*c),Y=z.map(q=>-q.a),mx=Math.min(...X),my=Math.min(...Y),sc=96/Math.max(Math.max(...X)-mx,Math.max(...Y)-my,1e-9);return z.map((_,i)=>Math.round((X[i]-mx)*sc+2)+','+Math.round((Y[i]-my)*sc+2)).join(' ')}
function gStop(){if(gW!=null){navigator.geolocation.clearWatch(gW);gW=null}}
function gStart(){if(gW!=null)return;PL.gp={p:[],l:null,v:0,ok:false};gW=navigator.geolocation.watchPosition(x=>{if(!PL?.gp)return gStop();const G=PL.gp,q={a:x.coords.latitude,o:x.coords.longitude,t:x.timestamp};if(x.coords.accuracy>40)return;const was=G.ok;G.ok=true;if(!was)plR();if(PL.ph!=='work'){G.l=null;G.v=0;return}
  if(!G.l){G.l=q;G.p.push(q);return}const d=hvK(G.l,q),s=(q.t-G.l.t)/1000;if(!(s>0))return;if(d<Math.max(.004,x.coords.accuracy/4000)){if(s>15){G.v=0;G.l=q}return}const v=d/s*3600;if(v>30){G.l=q;return}PL.km+=d;G.v=G.v?G.v*.6+v*.4:v;G.l=q;G.p.push(q)},
  e=>{if(e.code!==1){if(PL?.gp)PL.gp.v=0;return}gStop();if(PL){PL.gp=null;plR()}toast(e.code===1?'Location not allowed. We continue with the speed estimate':'')},{enableHighAccuracy:true,maximumAge:0,timeout:30000})}
Object.assign(NACT,{gps(){if(PL.gp){gStop();PL.gp=null}else gStart();plR()}});
setInterval(()=>{if(gW!=null&&(!PL||PL.ph==='sum'))gStop()},1000);
 
let upT=0;async function upd(){if(!WEB||document.hidden||Date.now()-upT<6e4)return;upT=Date.now();try{const me=[...document.scripts].map(x=>/app\.\w+\.js\?v=(\w+)/.exec(x.src)?.[1]).find(Boolean),t=await(await fetch('./?u='+upT,{cache:'no-store'})).text(),n=/\?v=(\w+)/.exec(t.slice(t.lastIndexOf('document.write')))?.[1];
 if(!me||!n||n===me||sessionStorage.getItem('fz-up')===n)return;const f=document.activeElement;if(PL||$('#dlg').open||(f&&/INPUT|TEXTAREA|SELECT/.test(f.tagName))||!['app','pick'].includes(scr)){upT=0;return}
 sessionStorage.setItem('fz-up',n);if(scr==='app'&&pid&&S.p&&mode!=='demo')sessionStorage.setItem(RKEY,JSON.stringify({pid,at:Date.now()}));await flush();location.reload()}catch{}}
if(WEB){document.addEventListener('visibilitychange',()=>setTimeout(upd,800));setInterval(upd,3e5);setTimeout(upd,5000);navigator.serviceWorker?.register('sw.js',{updateViaCache:'none'}).catch(()=>{});navigator.storage?.persist?.().catch(()=>{})}

 
const VF={today:vToday,food:vFood,move:vMove,sleep:vSleep,progress:vProg,plan:vPlan,reports:vReports,prefs:vPrefs};
function render(keep){if(PL)return;if(mode==='load'&&scr!=='pick'||scr==='splash')return;if(scr==='app'&&S.p&&mode!=='demo')keepTheme();const lg=lgH();legOn=!!lg;CH=[];bust();const y=scrollY,pick=scr==='pick',setup=!pick&&!S.p,gate=!pick&&!setup&&mode!=='demo'&&needC(S),bare=!lg&&(pick||setup&&step===0);document.body.classList.toggle('bare',bare);
  $('#demo').hidden=mode!=='demo'||bare;$('#local').hidden=WEB||base!=='local'||mode==='demo'||bare;const off=pick||setup||gate;
  for(const id of['#nav','#tabs'])$(id).style.display=off?'none':'';$('#tabs').hidden=off;$('#acts').style.display=off&&!WEB?'none':'';if(off)$('#acts').innerHTML=langTop();
  if(pick||bare){let u={};try{u=JSON.parse(localStorage.getItem('fz-th')||'{}')}catch{}applyTheme(u)}else if(mode==='demo'||setup)applyTheme(uiNow());
  if(lg)$('#app').innerHTML=lg==='admin'?vAdmin():vLegal(lg);
  else if(gate)$('#app').innerHTML=fem(vGate());
  else if(pick)$('#app').innerHTML=vPick();
  else if(setup){if(!W)W=DEF();$('#app').innerHTML=fem(step&&!W.cok?vCons():vWelcome())}
  if(!pick&&!setup&&!gate){const tab=v=>`<a href="#${v[0]}" ${V.view===v[0]?'aria-current="page"':''}>${ic(v[2])}${v[1]}</a>`;$('#nav').innerHTML=VIEWS.map(v=>`<a href="#${v[0]}" ${V.view===v[0]?'aria-current="page"':''}>${v[1]}</a>`).join('');$('#tabs').innerHTML=tab(VIEWS[0])+tab(VIEWS[1])+`<button data-a="quick" aria-label="Quick log">${ic('plus')}</button>`+tab(VIEWS[2])+tab(VIEWS[4]);
   $('#acts').innerHTML=`<button class="ib bel ${nt().on?'':'off'}" data-a="nbOpen" aria-label="Notifications" title="Notifications">${ic('bell')}</button>${langTop()}<button class="ib wide" data-a="addP" aria-label="Add account" title="Add account">${ic('user')}</button><button class="ib" data-a="account" aria-label="Account ${esc(P().name)}">${avat(P().name,pid||'0')}</button><button class="ib mob" data-a="menu" aria-label="All sections">${ic('menu')}</button>`;if(!lg)$('#app').innerHTML=fem((held()&&['today','plan','reports','progress'].includes(V.view)?vHold:VF[V.view])())}
  nbBadge();
  if(bare)$('#app').insertAdjacentHTML('beforeend',langTop('tp'));
  $('#app').insertAdjacentHTML('beforeend',`<footer class="cpy ${bare?'w':''}"><span class="lgl"><a href="#legal-privacy">Privacy</a> <a href="#legal-terms">Terms</a> <a href="#legal-disclaimer">Disclaimer</a>${langBtn('lnk')}</span>${bare?'':'<span class="lgn">General estimates for education and fitness, not a medical prescription.</span>'}All rights reserved <bdi dir="ltr">© ${new Date().getFullYear()} Khaled Alhamri</bdi></footer>`)
  drawAll();if(keep)scrollTo(0,y);if(!off&&!lg&&!held()&&V.view==='reports')setTimeout(preview,30)}
async function dropAcc(i){if(base==='db'){try{const q=await store.get(),pat=new RegExp('^'+pre(i)+'(main|m\\d{4}-\\d\\d)$');for(const s of q.docs)if(pat.test(s.id)){await store.doc(s.id).delete();exists.delete(s.id)}}catch{return false}}delete ALL[i];if(base==='local'){lsSave();try{localStorage.removeItem('mizan-v1')}catch{}}return true}
const pinH=(s,v)=>{const r=rng('fz'+s+v);let o='';for(let i=0;i<4;i++)o+=Math.floor(r()*1e9).toString(36);return o};
function openP(i){pid=i;S=ALL[i].S;D=ALL[i].D;mode=base;scr='app';W=null;step=0;V.date=V.anchor=today();V.view='today';if(location.hash&&location.hash!=='#today')location.hash='today';render();scrollTo(0,0);try{localStorage.setItem('fz-last',P().name)}catch{}CW={};if(needC(S))return toast('Hello '+first1(P().name));retain();motto(()=>{liveCheck();stApply()})}
const nameDlg=()=>open_('Change name',`<form class="stack" data-s="name"><label class="fl"><span>Name</span><input id="nm" maxlength="40" value="${esc(P()?.name||'')}"></label><p class="sm mut">You will sign in with this name next time.</p><button class="btn a">Save</button></form>`);
const own=i=>ALL[i]?.S.own||i;let tries=0,lockT=0;
const mkPin=v=>{const s=Math.random().toString(36).slice(2);return{s,h:pinH(s,v)}};
const begin=o=>{if(!ownerV)return open_('Registration is closed','<p>This is a private version and registration is not open to the public until legal requirements are complete. You can view the demo.</p>');leave();CW={};pid=newId();OWN=o||pid;NP={a:'',b:''};scr='app';W={...DEF(),_new:true};step=1;render();scrollTo(0,0)};let OWN=null;
const leave=()=>{moN=null;$('#mot').hidden=true;if(PL){PL=null;document.body.style.overflow='';$('#ply').hidden=true}flush();shut();clearInterval(rt);$('#rest').style.display='none';scr='pick';pid=null;S={};D={};W=null;step=0;mode=base;bust()};
function route(){if(WEB&&stHash())return;if(lgH()||legOn){if(!lgH())admOn=false;render();scrollTo(0,0);if(lgH()||scr!=='app'||!S.p)return}if(scr!=='app'||!S.p)return;const h=location.hash.slice(1);if(VIEWS.some(v=>v[0]===h)){if(V.view!==h){V.view=h;if((h==='today'||h==='sleep')&&V.date>today())V.date=today();render();scrollTo(0,0)}}else if(!h&&V.view!=='today'){V.view='today';render()}}
addEventListener('hashchange',route);
const go=v=>{if(location.hash==='#'+v)render();else location.hash=v};
const askYes=(t,b,y,a,v='')=>open_(t,`<div class="stack"><p>${b}</p><div class="row"><button class="btn d" data-a="${a}" data-v="${v}">${y}</button><button class="btn o" data-a="close">Cancel</button></div></div>`);
let AF=null;
const slotNow=()=>{const mt=mealTimes(P(),today()),n=hm(nowHM());let b=0,bd=1e9;mt.forEach((t,i)=>{const x=Math.abs(hm(t)-n),q=Math.min(x,1440-x);if(q<bd){bd=q;b=i}});return b};
const nrm=s=>s.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064b-\u0652]/g,'').toLowerCase();
function foodList(){const q=nrm(AF.q||''),cnt={};for(let i=0;i<30;i++)(D[addD(today(),-i)]?.food||[]).forEach(x=>cnt[x.f]=(cnt[x.f]||0)+1);return allFoods().filter(f=>(!AF.g||f.g===AF.g)&&(!q||nrm(f.n).includes(q))).sort((a,b)=>(cnt[b.id]||0)-(cnt[a.id]||0)||(P().pantry.includes(b.id)-P().pantry.includes(a.id)))}
const flHTML=()=>{const l=foodList();return l.slice(0,60).map(f=>`<button class="fd" data-a="pickF" data-v="${f.id}"><span><b>${esc(f.n)}</b>${f.fl.includes('~')?' <span class="mut sm">estimate</span>':''}<br><span class="mut sm">Protein source ${N(f.p,1)}, carbs ${N(f.c,1)}, fat ${N(f.t,1)} per 100 g</span></span><span class="num">${N(f.k)}</span></button>`).join('')||`<p class="mut">No item with this name.</p><button class="btn" data-a="custom">Add it from the label</button>`};
function addDlg(slot){AF={q:'',g:'',s:slot??slotNow()};open_('Add food',`<div class="stack"><div class="seg" id="afs">${mealSlots(P()).map(m=>`<button data-a="afs" data-v="${m.i}" aria-pressed="${AF.s===m.i}">${m.n}</button>`).join('')}</div><input id="afq" placeholder="Search: chicken, rice, dates" aria-label="Search for food"><select id="afg" aria-label="Group"><option value="">All groups</option>${Object.entries(GROUPS).map(g=>`<option value="${g[0]}">${g[1]}</option>`).join('')}</select><button class="btn o" data-a="custom">${ic('plus')} New item from its label</button><div id="afl">${flHTML()}</div></div>`)}
function amtDlg(f,g,j){AF={...AF,f,j};open_(f.n,`<form class="stack" data-s="amt"><label class="fl"><span>Weight in grams</span><input id="amg" inputmode="decimal" value="${g}"></label>${f.ug?`<div class="chips">${[.5,1,2,3].map(n=>`<button type="button" class="chip" data-a="amu" data-v="${n*f.ug}">${N(n,1)} ${f.u}</button>`).join('')}</div>`:''}<div id="amr" class="pan f"></div><p class="sm mut">A kitchen scale is more accurate than guessing.</p><button class="btn a">${j==null?'Add to '+(mealSlots(P())[AF.s]?.n||'Today'):'Save'}</button></form>`);amr()}
function amr(){const g=num($('#amg')?.value)||0,m=mac(AF.f,g);$('#amr').innerHTML=`<p class="big">${N(m.k)} <span class="sm">kcal</span></p><p>Protein source ${N(m.p,1)} g, carbs ${N(m.c,1)} g, fat ${N(m.t,1)} g</p>`}
function editDlg(i){W={...clean(DEF()),...clean(P())};W.w0=+wNow().toFixed(1);W._i=i;W.scr0=W.scr==='ok'?'ok':W.scr?'q':undefined;open_(SECT[i][0],editHTML())}
const editHTML=()=>`<div class="stack" style="--g:20px">${SECT[W._i][1]()}<div id="werr" class="err" role="alert"></div><button class="btn a" data-a="saveP">Save and recalculate</button></div>`;
const reW=()=>{const y=dlg.open?dlg.scrollTop:scrollY;if(dlg.open){$('#db').innerHTML=fem(editHTML());dlg.scrollTop=y}else{render();scrollTo(0,y)}};
let rt;function rest(sec){clearInterval(rt);const b=$('#rest'),end=Date.now()+sec*1000;b.style.display='block';const f=()=>{const l=Math.ceil((end-Date.now())/1000);if(l<=0){clearInterval(rt);b.textContent='Rest is over';try{navigator.vibrate?.(300)}catch{}setTimeout(()=>b.style.display='none',3500)}else b.textContent='Rest '+dig(Math.floor(l/60)+':'+pad(l%60))};f();rt=setInterval(f,500)}
function applyPatch(t,patch){const prev=clean(P());S.log=[...(S.log||[]),{d:today(),t,prev}].slice(-30);S.log.slice(0,-1).forEach(l=>delete l.prev);S.p={...P(),...patch};const d=D[today()];if(d?.T)delete d.T;save('main');if(d)setDay(today(),()=>{});bust()}
const wk0=()=>weekFrom();

const ACT={
 lang:langGo,
 motX,
 menu(){open_('All sections',`<div class="grid" style="--c:130px">${VIEWS.map(v=>`<a class="btn o" style="text-decoration:none" data-a="goto" href="#${v[0]}">${ic(v[2])} ${v[1]}</a>`).join('')}${WEB?`<button class="btn o" data-a="lang">${EN?'العربية':'English'}</button>`:''}<button class="btn o" data-a="colors">${ic('palette')} Colors</button></div>`)},goto(v,e){shut()},
 close:shut,demo(){flush();$('#splash').hidden=true;pid='0';demo();scr='app';shut();V.view='today';V.date=V.anchor=today();render();scrollTo(0,0)},
 exitDemo(){if(base==='load'){S={};D={};pid=null;mode='load';scr='splash';$('#splash').hidden=false;$('#splash').classList.remove('out');return}leave();render();scrollTo(0,0)},
 newP(){if(base==='load')return;if(legacy()&&!people().some(([,x])=>x.S.pin))return ACT.adopt();begin()},
 addP(){if(base==='load')return;if(mode==='demo'||!S.p)return begin();open_('Add account',`<div class="stack"><button class="pan w" style="border:0;text-align:start" data-a="newP"><h3>For someone else</h3><p>A separate account with its own name and PIN. They do not see yours and you do not see theirs.</p></button><button class="pan s" style="border:0;text-align:start" data-a="mine"><h3>Another account for me</h3><p>A second plan or goal under a different name. Switch between your accounts with one tap.</p></button></div>`)},
 mine(){begin(own(pid))},
 adopt(){const x=legacy();if(!x)return begin();open_('Your new account',`<form class="stack" data-s="adopt"><p>We will move your weight, plan and everything you logged to this account, then delete the old one.</p><label class="fl"><span>Name</span><input id="nm" maxlength="40" value="${esc((x[1].S.p.name||'').trim())}"></label><div class="grid" style="--c:140px"><label class="fl"><span>PIN (4 digits)</span><input id="c1" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password"></label><label class="fl"><span>Repeat the PIN</span><input id="c2" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password"></label></div><div class="grid" style="--c:140px"><label class="fl"><span>Sex</span><select id="cx"><option value="m" ${x[1].S.p.sex==='m'?'selected':''}>Male</option><option value="f" ${x[1].S.p.sex==='f'?'selected':''}>Female</option></select></label><label class="fl"><span>Age</span><input id="cg2" inputmode="numeric" value="${x[1].S.p.age||''}"></label></div><div class="err" id="perr2" role="alert"></div><button class="btn a">Create account and move my data</button><button type="button" class="btn o" data-a="fresh">Empty account without moving</button></form>`)},
 fresh(){begin()},
 async pullOld(){const x=legacy();if(!x||!S.p)return;const add=Object.keys(x[1].D).filter(d=>!hasData(D[d]));add.forEach(d=>{D[d]=clean(x[1].D[d])});const c=(x[1].S.custom||[]).filter(f=>!(S.custom||[]).some(y=>y.id===f.id));S.custom=[...(S.custom||[]),...c];ALL[pid]={S,D};bust();
  if(mode==='db'){['main',...add].forEach(k=>dirty.add(pid+'|'+k));await flush();if(dirty.size)return toast('The move was not completed and the old account remains. Try again')}if(!await dropAcc(x[0]))toast('Data moved, but the old account could not be deleted. Try again');else toast('Your previous data was moved');render(true)},
 pinLost(){open_('Forgot PIN',`<form class="stack" data-s="unpin"><p>Enter your registered account details, then choose a new PIN.</p><label class="fl"><span>Name</span><input id="un" maxlength="40" value="${esc($('#ln')?.value||'')}"></label><div class="grid" style="--c:130px"><label class="fl"><span>Registered age</span><input id="ua" inputmode="numeric"></label><label class="fl"><span>Registered height (cm)</span><input id="uh" inputmode="decimal"></label></div><label class="fl"><span>New PIN</span><input id="up" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password"></label><div class="err" id="perr2" role="alert"></div><button class="btn a">Save and sign in</button></form>`)},
 pinSet(){if(mode==='demo')return toast('Available in real accounts');open_('Change PIN',`<form class="stack" data-s="setpin"><label class="fl"><span>Current PIN</span><input id="op" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label><label class="fl"><span>New PIN (4 digits)</span><input id="np" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password"></label><div class="err" id="perr2" role="alert"></div><button class="btn a">Save</button></form>`)},
 account(){const l=mode==='demo'?[]:people().filter(([i])=>i!==pid&&own(i)===own(pid));open_('My accounts',`<div class="stack"><div class="row">${avat(P().name,pid||'0')}<div><h3>${esc(P().name)||'Unnamed account'}</h3><span class="sm mut">${mode==='db'?'Saved in your account':mode==='local'?'Saved in this browser':'Demo'}</span></div></div>${l.map(([i,x])=>`<button class="fd" data-a="enter2" data-v="${i}"><span class="row">${avat(x.S.p.name,i)}<b>${esc(x.S.p.name)||'Unnamed account'}</b></span>${ic('swap')}</button>`).join('')}<button class="btn a" data-a="addP">${ic('user')} Add account</button><button class="btn o" data-a="rename">Change name</button><button class="btn o" data-a="logout">Sign out</button></div>`)},
 enter2(i){if(!ALL[i]||own(i)!==own(pid))return;leave();openP(i)},rename(){mode==='demo'?toast('Available in real accounts'):nameDlg()},logout(){leave();render();scrollTo(0,0)},
 async pullLocal(){const l=lsRead();if(!l)return;for(const i in l){ALL[i]=l[i];dirty.add(i+'|main');new Set(Object.keys(l[i].D).map(d=>d)).forEach(d=>dirty.add(i+'|'+d))}render();await flush();toast('Your data was moved to your account')},
 quick(){const T=[...(held()?[]:[['addFood','Food item','food','f']]),['steps','Steps','shoe','m'],['qWater','Cup of water','drop','w'],['qWeigh','Weight','scale','w'],['logSleep','Sleep','sleep','s'],...(held()?[]:[['sport','Sport','ball','m'],['goMove','Today’s workout','play','m']])];V.date>today()&&(V.date=today());open_('Quick log',`<div class="grid" style="--c:130px">${T.map(t=>`<button class="pan ${t[3]}" style="border:0;display:grid;justify-items:center;gap:6px;min-height:100px;align-content:center" data-a="${t[0]}">${ic(t[2])}<b>${t[1]}</b></button>`).join('')}</div>`)},
 qWater(){shut();ACT.water(250);toast('Added a cup of water')},qWeigh(){open_('Your weight today',`<form class="stack" data-s="weight2"><label class="fl"><span>Weight in kilograms</span><input id="iw2" inputmode="decimal" placeholder="${N(wNow(),1)}"></label><button class="btn a">Save</button></form>`)},
 mtab(v){V.move=v;render()},libe(v){V.libE=v;render(true)},place(v){if(P().place===v)return;applyPatch('Training place changed',{place:v});delete V.libE;render(true);toast({home:'Your workouts are now at home with no equipment',db:'Your workouts are now at home with dumbbells',gym:'Your workouts are now at the gym'}[v])},libg(v){V.libG=v;render(true)},
 exInfo(id){const e=EX.find(x=>x.id===id),i=PTI[e.pt];open_(e.n,`<div class="stack">${held()?'':`<button class="btn a xl" data-a="frOne" data-v="${id}">${ic('play')} Start workout</button>`}<div id="mv" class="mv">${pic(src(id,0),"Movement: "+e.n,1)}${one(id)?"":pic(src(id,1),"",1)}</div>${one(id)?'':`<button class="btn o" data-a="mvT">${calm()?'Play movement':'Pause movement'}</button>`}<h3>Method</h3><p>${e.how}</p><h3>Muscles worked</h3>${musc(id)}<p><b>Breathing:</b> ${i[0]}.</p><p><b>Common mistake:</b> ${i[1]}.</p><p class="sm mut">${EQN[e.eq]}, ${['','From beginner level','From intermediate level','Advanced'][e.lv]}. Stop if you feel sharp joint pain.</p></div>`);anim={on:!calm()}},
 mvT(v,b){if(!anim)return;anim.on=!anim.on;b.textContent=anim.on?'Pause movement':'Play movement'},
 wback(){step--;if(step===0){leave()}render();scrollTo(0,0)},
 wnext(){const e=check(step-1);if(e.length){$('#werr').innerHTML=e.map(x=>esc(isF()?femT(x):x)).join('<br>');return}
  if(step<SECT.length){step++;render();scrollTo(0,0);return}
  const cw=W.cw||{};norm();const pin=mkPin(dg4(NP.a)||'0000');NP={a:'',b:''};delete W._new;const p={...W,start:today(),start0:today(),turboUntil:null};S={...S,p,pin,own:OWN||pid,custom:S.custom||[],log:[],ui:S.ui||{}};CNS.forEach(x=>setC(S,x[0],cw[x[0]]));W=null;step=0;setDay(today(),d=>{d.w=p.w0;if(Object.keys(p.meas).length)d.meas=p.meas});save('main');try{localStorage.setItem('fz-last',p.name)}catch{}V.view='plan';location.hash='plan';render();scrollTo(0,0);toast('Hello '+first1(S.p.name)+', your plan is ready')},
 w(v,e){const b=e,k=b.dataset.k;v=JSON.parse(v);if(b.dataset.m){const a=W[k]||[];W[k]=a.includes(v)?a.filter(x=>x!==v):[...a,v]}else W[k]=v;if(k==='sex')applyTheme(uiNow());if(k==='goal'){if(!GOALS[W.goal].dir)W.target=null;if(W.pace===3)W.pace=1}if(k==='ramadan'||k==='mealsN')W.times=null;reW()},
 wpan(v){W.pantry=W.pantry.includes(v)?W.pantry.filter(x=>x!==v):[...W.pantry,v];reW()},
 editP(v){editDlg(+v)},
 saveP(){const e=[...new Set([...check(0),...check(1),...check(3)])];if(e.length){$('#werr').innerHTML=e.map(x=>esc(isF()?femT(x):x)).join('<br>');return}
  norm();const o=P(),n=clean(W);delete n._i;W=null;n.turboUntil=null;const re=['goal','target','pace','life','sex','h','age'].some(k=>o[k]!==n[k])||Math.abs(n.w0-wNow())>.15;
  if(re){n.start=today();if(o.goal!==n.goal||o.pace!==n.pace)n.adj=0}else{n.start=o.start;n.w0=o.w0}
  if(Math.abs(n.w0-wNow())>.15&&re)setDay(today(),d=>{d.w=n.w0});
  applyPatch(re?'Data or goal changed':'Settings changed',n);shut();render(true);toast('Your plan was recalculated')},
 dprev(){V.date=addD(V.date,-1);render(true)},dnext(v,e){if(diffD(today(),V.date)<+e.dataset.max){V.date=addD(V.date,1);render(true)}},dtoday(){V.date=today();render(true)},
 water(v){setDay(V.date,d=>{d.water=clamp((d.water||0)+ +v,0,10000)});render(true)},
 weigh(){$('#iw').focus()},goMove(){shut();V.move='day';go('move')},
 logMeal(i){const m=mealPlan(V.date).meals[+i];setDay(V.date,d=>{d.food=[...(d.food||[]),...m.items.map(x=>logItem(x.f,x.g,m.i))]});render(true);toast('Logged meal '+m.n)},
 addFood(v){addDlg(v===''||v==null?undefined:+v)},
 afs(v){AF.s=+v;document.querySelectorAll('#afs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v))},
 pickF(v){const f=foodBy(v);amtDlg(f,f.por,null)},amu(v){$('#amg').value=v;amr()},
 editLog(j){const x=D[V.date].food[+j],f={id:x.f,n:x.n,k:x.k/x.g*100,p:x.p/x.g*100,c:x.c/x.g*100,t:x.t/x.g*100,b:x.b/x.g*100,ug:foodBy(x.f)?.ug,u:foodBy(x.f)?.u,fl:''};AF={s:x.s};amtDlg(foodBy(x.f)||f,x.g,+j)},
 delLog(j){const x=D[V.date].food[+j];setDay(V.date,d=>{d.food.splice(+j,1)});render(true);toast('Deleted '+x.n)},
 copyY(){const y=D[addD(V.date,-1)]?.food;if(!y?.length)return toast('No food logged yesterday');setDay(V.date,d=>{d.food=[...(d.food||[]),...clean(y)]});render(true);toast('Yesterday’s food copied')},
 swapF(key){const x=mealPlan(V.date).meals.flatMap(m=>m.items).find(i=>i.key===key),m=mealPlan(V.date).meals.find(m=>m.items.includes(x));const gs=x.role==='Protein source'?['pr','lg','da']:x.role.startsWith('Starch')?['st','lg']:x.role==='Vegetable or fruit'?['vg','fr']:[x.f.g];
  const a=allFoods().filter(f=>gs.includes(f.g)&&f.id!==x.f.id&&f.m.includes(m.k)&&P().pantry.includes(f.id)&&foodOk(f,P()));open_('Swap '+x.f.n,`<p class="mut">From what you have. We rebalance amounts after the swap.</p>${a.map(f=>`<button class="fd" data-a="setPick" data-k="${esc(key)}" data-v="${f.id}"><b>${esc(f.n)}</b><span class="mut sm">${GROUPS[f.g]}</span></button>`).join('')||'<p>No alternative in your list for this meal. Add items from My pantry.</p>'}`)},
 setPick(v,e){const t=today();S.picks=Object.fromEntries(Object.entries(S.picks||{}).filter(([d])=>d>=t));(S.picks[V.date]??={})[e.dataset.k]=v;save('main');shut();render(true);
  if(!mealPlan(V.date).meals.some(m=>m.items.some(i=>i.f.id===v)))toast('This item does not suit that meal, so we kept the original')},
 reroll(){S.seed=Object.fromEntries(Object.entries(S.seed||{}).filter(([d])=>d>=addD(today(),-7)));S.seed[V.date]=(S.seed[V.date]||0)+1;if(S.picks)delete S.picks[V.date];save('main');render(true)},
 ftab(v){V.food=v;render()},openDay(v){V.date=v;V.food='day';render();scrollTo(0,0)},
 pan(v){const p=P();p.pantry=p.pantry.includes(v)?p.pantry.filter(x=>x!==v):[...p.pantry,v];save('main');render(true)},
 got(v){S.got=(S.got||[]).includes(v)?S.got.filter(x=>x!==v):[...(S.got||[]),v];save('main')},
 async copyShop(){const t=shopList().map(x=>`${x.f.n}: ${x.g>=1000?(x.g/1000).toFixed(1)+' kg':x.g+' g'}`).join('\n');try{await navigator.clipboard.writeText(t);toast('List copied')}catch{open_('Shopping list',`<textarea rows="12" readonly>${esc(t)}</textarea>`)}},
 custom(){open_('New item',`<form class="stack" data-s="custom"><p class="mut">Copy the values from the product label per 100 g.</p><label class="fl"><span>Name</span><input id="cn" maxlength="60"></label><div class="grid" style="--c:120px">${[['ck','Calories'],['cp','Protein g'],['cc','Carbs g'],['ct','Fat g'],['cb','Fiber g'],['cg','Your usual serving g']].map(x=>`<label class="fl"><span>${x[1]}</span><input id="${x[0]}" inputmode="decimal"></label>`).join('')}</div><label class="fl"><span>How should the plan use it?</span><select id="cr"><option value="">Logging only</option><option value="pr">Protein source</option><option value="st">Starch</option><option value="da">Dairy source</option><option value="fr">Fruit piece</option><option value="ft">Fats and nuts</option></select></label><div class="err" id="cerr" role="alert"></div><button class="btn a">Save item</button></form>`)},
 ovr(v){setDay(today(),d=>{d.ov=v||null;d.se=null});setDay(today(),()=>{});V.date=today();if(V.view==='move')render(true);else go('move')},
 woDone(){const dt=V.date,ss=sess(dt);setDay(dt,d=>{const on=!d.wo?.done;d.wo={...(d.wo||{}),done:on,min:ss.min+(ss.walk||0),k:Math.round(metKcal(sessMet(ss.t),wNow(),ss.min)+(ss.walk?metKcal(3.8,wNow(),ss.walk):0))};if(!d.se||dt===today())d.se=seOf(ss)});render(true);if(D[dt].wo.done)toast('Well done, workout logged')},
 swapE(k){S.swaps={...(S.swaps||{}),[k]:((S.swaps||{})[k]||0)+1};const a=session(P(),sess(V.date).t,V.date,S.swaps);save('main');render(true)},
 rest(v){rest(+v)},restStop(){clearInterval(rt);$('#rest').style.display='none'},
 addAct(v){const wk=v==='week'||V.date>today();open_('Add sport',`<form class="stack" data-s="act"><label class="fl"><span>Sport</span><select id="aa">${ACTS.map(a=>`<option value="${a.id}">${a.n}</option>`).join('')}<option value="x">Another sport I type</option></select></label><div id="acx" class="stack" hidden><label class="fl"><span>Sport name</span><input id="an" maxlength="40"></label><label class="fl"><span>Intensity</span><select id="ai"><option value="3">Light: you can talk and sing easily</option><option value="5" selected>Moderate: you can talk but not sing</option><option value="8">Vigorous: only a few words</option></select></label></div><label class="fl"><span>Duration in minutes</span><input id="am" inputmode="numeric" value="60"></label><label class="fl"><span>When?</span><select id="aw">${V.date<=today()?`<option value="">I played it ${V.date===today()?'Today':fd(V.date)}, log it</option>`:''}${DOW.map((d,i)=>`<option value="${i}" ${wk&&i===toD(V.date).getDay()?'selected':''}>Every ${d}, add it to my schedule</option>`).join('')}</select></label><p class="sm mut">A recurring sport is included in your daily needs and schedule. A one-time activity is logged without raising your food goal, because estimates often run high. Count only actual playing minutes.</p><button class="btn a">Save</button></form>`)},
 spDone(k){const x=P().sports.find(y=>y.k===k);if(!x)return;setDay(V.date,d=>{d.act=[...(d.act||[]),{id:x.id,n:x.n,min:x.min,v:x.v,sp:k,k:Math.round(metKcal(x.met,wNow(),x.min))}]});render(true);toast('Well done, logged '+x.n)},
 spDel(k){P().sports=P().sports.filter(x=>x.k!==k);save('main');setDay(today(),()=>{});render(true);toast('Removed from your schedule')},
 delAct(i){setDay(V.date,d=>{d.act.splice(+i,1)});render(true)},
 logSleep(){const d=D[V.date]||{},s=sleepPlan(P(),addD(V.date,-1));open_('Last night’s sleep',`<form class="stack" data-s="sleep"><p class="mut">The night you woke up from ${V.date===today()?'Today':fd(V.date)}.</p><div class="grid" style="--c:150px"><label class="fl"><span>Fell asleep</span><input type="time" id="sb" value="${d.sl?.bed||s.bed}"></label><label class="fl"><span>Woke up</span><input type="time" id="sw" value="${d.sl?.wake||s.wakeN}"></label></div><label class="fl"><span>Sleep quality</span><select id="sq">${[['5','Excellent'],['4','Good'],['3','Fair'],['2','Poor'],['1','Bad']].map(x=>`<option value="${x[0]}" ${+x[0]===(d.sl?.q||4)?'selected':''}>${x[1]}</option>`).join('')}</select></label><button class="btn a">Save</button></form>`)},
 scoreInfo(){open_('Score',scoreHTML(V.view==='progress'&&V.kind==='day'?V.anchor:V.view==='progress'?today():V.date))},
 kind(v){V.kind=v;V.anchor=today();render(true)},pshift(v){const a=shift(V.kind,period(V.kind,V.anchor).s,+v);if(a<=today()){V.anchor=a;render(true)}},
 retOk(){shut();ACT._r?.();ACT._r=null},measOk(){setC(S,'meas',true);save('main');ACT.meas()},
 meas(){if(mode!=='demo'&&!cOn(S,'meas'))return open_('Body measurements','<div class="stack"><p>Storing waist, hip and chest is optional and needs separate consent. We use them only to chart changes, and withdrawing consent deletes them.</p><button class="btn a" data-a="measOk">I agree, log my measurements</button><button class="btn o" data-a="close">No thanks</button></div>');const m=P().meas||{};open_('Body measurements',`<form class="stack" data-s="meas"><p class="mut">Measure in the morning with a loose tape, at the same spot each time.</p><div class="grid" style="--c:130px">${[['waist','Waist at the navel'],['hip','Hip'],['chest','Chest']].map(x=>`<label class="fl"><span>${x[1]} (cm)</span><input id="m-${x[0]}" inputmode="decimal" value="${m[x[0]]??''}"></label>`).join('')}</div><div class="err" id="merr" role="alert"></div><button class="btn a">Save</button></form>`)},
 alt(id){const a=diag().alt.find(x=>x.id===id);if(!a)return;applyPatch(a.t,a.patch);render();scrollTo(0,0);toast('Applied: '+a.t)},
 undoAlt(){const l=S.log.pop();if(l?.prev)S.p=l.prev;save('main');const d=D[today()];if(d){delete d.T;setDay(today(),()=>{})}render(true);toast('The previous plan is back')},
 adapt(){applyPatch(P().adaptive?'Back to the equations':'Actual needs applied',{adaptive:!P().adaptive});render(true)},
 tog(v){applyPatch('Quick setting changed',{[v]:!P()[v],...(v==='ramadan'?P().ramadan?{times:null,trainT:P().prevT||'17:00'}:{times:null,prevT:P().trainT,trainT:'20:30'}:{})});render(true);if(v==='ramadan'&&P().ramadan)toast('Exercise moved to 8:30 pm after iftar. You can change it')},
 ui(v,b){S.ui={...(S.ui||{}),[b.dataset.k]:v};applyTheme(uiNow());save('main');render(true)},colors(){shut();V.view='prefs';location.hash='prefs';render();$('#colors')?.scrollIntoView()},
 digits(){S.ui={...(S.ui||{}),ar:!false};save('main');render(true)},autoT(){P().times=null;save('main');render(true);toast('Times calculated from your sleep')},
 need(v){applyPatch('Needs calculation changed',{need:v||null});render(true)},
 eq(v){applyPatch('Metabolism equation changed',{bmrEq:v||null});render(true)},
 rep(v){V.rep=v;render(true)},pdf(){if(!RF)return toast('One moment, preparing the file');saveFile({perf:'Performance report',meals:'Meal plan',train:'Exercise schedule'}[V.rep]+' '+(V.rep==='perf'?period(V.kind,V.anchor).s:today())+'.pdf',RF)},
 csv(){saveFile('Fitness Zone Track log '+today()+'.csv',csv())},ics(){saveFile('Fitness Zone Track times.ics',ics())},backup(){saveFile('Fitness Zone Track backup '+today()+'.json',JSON.stringify({app:'mizan',v:1,S,D}))},
 wipe(){if(mode==='demo')return ACT.exitDemo();askYes('Delete account '+(esc(P().name)||'this person'),'This person’s profile and all logs will be deleted permanently. This cannot be undone. Other accounts are not affected. Download a backup first if you may want it.','Delete permanently','wipe2')},
 async wipe2(){shut();const i=pid;[...dirty].filter(k=>k.startsWith(i+'|')).forEach(k=>dirty.delete(k));if(!await dropAcc(i))return toast('Deletion was not completed. Try again');leave();render();scrollTo(0,0);toast('Account deleted')},
 async restore2(){const j=ACT._j;ACT._j=null;shut();if(!j||mode==='demo')return;S=j.S;D=j.D||{};ALL[pid]={S,D};bust();save('main');if(mode==='db'){for(const m of new Set(Object.keys(D).map(d=>d.slice(0,7))))try{await store.doc(pre(pid)+'m'+m).set(clean(monthDoc(D,m)));exists.add(pre(pid)+'m'+m)}catch{toast('Not all months were restored. Try again')}}render();toast('Backup restored')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=ACT[b.dataset.a]||LACT[b.dataset.a]||RACT[b.dataset.a]||NACT[b.dataset.a]||STA[b.dataset.a]||DACT[b.dataset.a]||FACT[b.dataset.a]||PACT[b.dataset.a]||SACT[b.dataset.a];if(!f||b.type==='checkbox')return;if(b.tagName==='BUTTON')e.preventDefault();f(b.dataset.v,b)});
dlg.addEventListener('click',e=>{if(e.target===dlg)shut()});dlg.addEventListener('close',()=>{anim=null;if(S.p)W=null});
document.addEventListener('submit',e=>{e.preventDefault();const s=e.target.dataset.s;
 const E=$('#perr2')||$('#perr'),i=e.target.dataset.i,v4=q=>dg4($(q).value);
 if(s==='login'){if(Date.now()<lockT)return E.textContent='Too many attempts. Wait half a minute.';const n=same($('#ln').value),x=people().find(([,y])=>y.S.pin&&same(y.S.p.name)===n),v=v4('#lp');if(!n||!v)return E.textContent='Enter the name and 4-digit PIN.';
  if(!x||pinH(x[1].S.pin.s,v)!==x[1].S.pin.h){$('#lp').value='';if(++tries>=5){tries=0;lockT=Date.now()+30000}return E.textContent='Wrong name or PIN.'}tries=0;return openP(x[0])}
 if(s==='adm'){if(Date.now()<lockT)return E.textContent='Too many attempts. Wait half a minute.';const v=v4('#ap');if(!v)return E.textContent='Enter 4 digits.';if(!ADM?.pin)ADM={pin:mkPin(v),log:ADM?.log||[]};else if(pinH(ADM.pin.s,v)!==ADM.pin.h){if(++tries>=5){tries=0;lockT=Date.now()+30000}admLog('Sign-in attempt with a wrong PIN');return E.textContent='Wrong PIN.'}admOn=true;admLog('Admin panel sign-in');render();return}
 if(s==='adopt'){const x=legacy(),n=$('#nm').value.trim(),v=v4('#c1');if(!x)return shut();if(!n)return E.textContent='Enter a name.';if(taken(n,x[0]))return E.textContent='This name is used by another account.';if(!v)return E.textContent='Enter a 4-digit PIN.';if(v!==v4('#c2'))return E.textContent='The PINs do not match.';const ag=num($('#cg2').value),sx=$('#cx').value;if(!(ag>=18&&ag<=100))return E.textContent='Enter an age between 18 and 100.';
  const b=e.target.querySelector('.btn.a');b.disabled=true;b.textContent='Moving your data';const id=newId(),y=clean(x[1]);y.S.p.name=n;y.S.p.age=Math.round(ag);y.S.p.sex=sx;y.S.pin=mkPin(v);y.S.own=id;fly.add(id+'|x');ALL[id]=y;
  (async()=>{try{if(base==='db'){for(const m of new Set(Object.keys(y.D).map(d=>d.slice(0,7)))){await store.doc(pre(id)+'m'+m).set(clean(monthDoc(y.D,m)));exists.add(pre(id)+'m'+m)}await store.doc(pre(id)+'main').set(clean(y.S));exists.add(pre(id)+'main')}}
   catch{fly.delete(id+'|x');delete ALL[id];b.disabled=false;b.textContent='Try again';return E.textContent='The move was not completed, and your previous data is unchanged.'}
   const ok=await dropAcc(x[0]);fly.delete(id+'|x');if(base==='local')lsSave();shut();openP(id);toast(ok?'Hello '+first1(n)+', your data was moved':'Your data was moved. You can delete the old account in Settings')})();return}
 if(s==='name'){const n=$('#nm').value.trim();if(!n)return toast('Enter a name');if(taken(n,pid))return toast('This name is used by another account');P().name=n;save('main');shut();render(true);toast('Hello '+first1(n))}
 if(s==='unpin'){if(Date.now()<lockT)return E.textContent='Too many attempts. Wait half a minute.';const x=people().find(([,y])=>y.S.pin&&same(y.S.p.name)===same($('#un').value)),v=v4('#up');if(!x||num($('#ua').value)!==x[1].S.p.age||num($('#uh').value)!==x[1].S.p.h){if(++tries>=5){tries=0;lockT=Date.now()+30000}return E.textContent='The details do not match.'}if(!v)return E.textContent='Enter a new 4-digit PIN.';x[1].S.pin=mkPin(v);shut();openP(x[0]);save('main')}
 if(s==='setpin'){const o=v4('#op'),v=v4('#np');if(S.pin&&(!o||pinH(S.pin.s,o)!==S.pin.h))return E.textContent='The current PIN is wrong.';if(!v)return E.textContent='Enter 4 digits.';S.pin=mkPin(v);save('main');shut();toast('PIN changed')}
 if(s==='steps'){const n=num($('#sti').value),g=+$('#stg').value;if(n!=null&&!(n>=0&&n<=100000))return toast('Enter a valid number of steps');if(g!==sgoal()){S.sg=g;save('main')}if(n!=null){const was=stOf(D[V.date>today()?today():V.date]);setDay(V.date>today()?today():V.date,d=>{d.st=Math.round(n)});toast(n>=g&&was<g?'Well done, you reached your step goal':'Steps saved')}shut();render(true);return}
 if(s==='weight2'){const w=num($('#iw2').value);if(!(w>=30&&w<=300))return toast('Enter a weight between 30 and 300 kg');setDay(V.date,d=>{d.w=Math.round(w*10)/10});shut();render(true);toast('Weight saved')}
 if(s==='weight'){const w=num($('#iw').value);if(!(w>=30&&w<=300))return toast('Enter a weight between 30 and 300 kg');const ref=wNow(),n=Object.values(D).filter(d=>d?.w).length;setDay(V.date,d=>{d.w=Math.round(w*10)/10});render(true);toast(n&&Math.abs(w-ref)>4?'Saved. This differs a lot from your trend, so check the number':'Weight saved')}
 if(s==='amt'){const g=num($('#amg').value);if(!(g>0&&g<=5000))return toast('Enter a valid weight in grams');const it=logItem(AF.f,g,AF.s);setDay(V.date,d=>{d.food=d.food||[];if(AF.j==null)d.food.push(it);else d.food[AF.j]=it});shut();render(true);toast('Logged '+AF.f.n)}
 if(s==='custom'){const v=i=>num($('#'+i).value),n=$('#cn').value.trim(),f={k:v('ck'),p:v('cp')??0,c:v('cc')??0,t:v('ct')??0,b:v('cb')??0},E=$('#cerr');if(!n||f.k==null)return E.textContent='Enter at least the name and calories.';if(f.p+f.c+f.t>101||f.k>900||Math.min(f.p,f.c,f.t,f.k,f.b)<0)return E.textContent='Check the values: nutrients cannot exceed 100 g in total, and calories cannot exceed 900.';
  const a=4*f.p+4*f.c+9*f.t;if(Math.abs(a-f.k)>Math.max(40,f.k*.3)&&E.dataset.ok!=='1'){E.dataset.ok='1';return E.textContent=`The nutrients add up to about ${N(a)} kcal, far from what you entered. Correct the values, or tap Save again to confirm.`}
  const r=$('#cr').value,id='c'+Date.now().toString(36),g=clamp(v('cg')||100,5,1000),role={pr:'bm',st:'bm',da:'bs',fr:'bs',ft:'bs'}[r]||'';S.custom=[...(S.custom||[]),{id,n,g:r||'cu',...f,por:g,st:5,mn:Math.max(5,r5(g/2)),mx:r5(g*2)||10,m:role,fl:'',u:'',ug:0}];if(r)P().pantry=[...P().pantry,id];save('main');bust();if(AF&&V.date<=today()&&V.view!=='prefs'&&V.food!=='pantry'){amtDlg(foodBy(id),g,null)}else{shut();render(true);toast('Item added')}}
 if(s==='spown'){const n=$('#on').value.trim(),m=+$('#oi').value;if(!n)return toast('Enter the sport name');spInfo({id:'x',n,met:m,v:m>=6?1:0})}
 if(s==='spsch'){const a=spInfo.a,n=spName(a),m=num($('#sdm').value),at=$('#sdt').value||null;if(!(m>0&&m<=600))return toast('Enter the duration in minutes');const old=(P().sports||[]).filter(x=>x.id===a.id&&x.n===n);if(!spInfo.d.length&&!old.length)return toast('Choose at least one day');
  P().sports=[...(P().sports||[]).filter(x=>!old.includes(x)),...spInfo.d.map(day=>({k:old.find(o=>o.day===day)?.k||Date.now().toString(36)+day,id:a.id,n,met:a.met,v:a.v,min:Math.round(m),day,at}))];save('main');setDay(today(),()=>{});shut();render(true);toast(spInfo.d.length?n+' is in your schedule: '+spInfo.d.map(i=>DOW[i]).join(', '):'Removed from your schedule')}
 if(s==='spkm'){const km=num($('#skmi').value);if(!(km>0&&km<=300))return toast('Enter the distance in kilometers');setDay(PL.dt,d=>{const a=d.act.find(z=>z.u===PL.u);if(!a)return;a.km=+km.toFixed(2);delete a.est;if(a.id in SPD){const v=km/(PL.acc/3600);if(v<=(isRun(a.id)?20:9))a.k=Math.round(metKcal(metSp(a.id,v),wNow(),PL.acc/60))}});plR();toast('Distance and calories updated')}
 if(s==='act'){const id=$('#aa').value,m=num($('#am').value),mt=+$('#ai').value,a=id==='x'?{id:'x',n:$('#an').value.trim(),met:mt,v:mt>=6?1:0}:ACTS.find(x=>x.id===id),w=$('#aw').value;if(!a.n)return toast('Enter the sport name');if(!(m>0&&m<=600))return toast('Enter the duration in minutes');const min=Math.round(m),n=a.n.replace(' (estimated from the closest sport)','');
  if(w===''){setDay(V.date,d=>{d.act=[...(d.act||[]),{id:a.id,n,min,v:a.v,k:Math.round(metKcal(a.met,wNow(),min))}]});toast('Logged '+n)}else{P().sports=[...(P().sports||[]),{k:Date.now().toString(36),id:a.id,n,met:a.met,v:a.v,min,day:+w}];save('main');setDay(today(),()=>{});toast(n+' is in your schedule every '+DOW[+w])}shut();render(true)}
 if(s==='sleep'){const b=$('#sb').value,w=$('#sw').value;if(!b||!w)return toast('Enter both times');const m=span(b,w);if(m<60||m>960)return toast('Check both times, because the duration is '+dur(m));setDay(V.date,d=>{d.sl={bed:b,wake:w,q:+$('#sq').value}});shut();render(true);toast('Logged '+dur(m))}
 if(s==='meas'){const m={};for(const k of['waist','hip','chest']){const v=num($('#m-'+k).value);if(v!=null){if(v<15||v>250)return $('#merr').textContent='Check the measurements in centimeters.';m[k]=v}}setDay(today(),d=>{d.meas=m});P().meas={...P().meas,...m};save('main');shut();render(true);toast('Measurements saved')}
 if(s==='times'){P().times=mealSlots(P()).map((_,i)=>$('#mt'+i).value||'12:00');save('main');render(true);toast('Times saved')}});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.col){const m=$('#cm').value,a=$('#ca').value;S.ui={...(S.ui||{}),th:'own',m,a};applyTheme(uiNow());return}
 if(t.dataset.np){NP[t.dataset.np]=t.value;$('#werr').textContent='';return}
 if(t.dataset.w){if($('#werr'))$('#werr').textContent='';const k=t.dataset.w.split('.'),v=t.value;if(k.length>1)(W[k[0]]??={})[k[1]]=v;else W[k[0]]=v;if($('#mk')&&['monthK','target'].includes(k[0]))$('#mk').innerHTML=fem('<p>'+feas()+'</p>').slice(3,-4)}
 else if(t.id==='spq'){const q=nrm(t.value);document.querySelectorAll('#db [data-cat]').forEach(c=>{let k=0;c.querySelectorAll('.spb').forEach(b=>{const o=nrm(b.textContent).includes(q);b.hidden=!o;k+=o});c.hidden=!k})}
 else if(t.id==='afq'){AF.q=t.value;$('#afl').innerHTML=flHTML()}else if(t.id==='amg')amr()});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.cn){CW[t.dataset.cn]=t.checked;const e=$('#cerr');if(e)e.textContent='';return}
 if(t.dataset.col){save('main');render(true);return}
 if(t.id==='aa')$('#acx').hidden=t.value!=='x';
 else if(t.id==='gpx'&&t.files[0]){gpx(t.files[0]);t.value=''}
 else if(t.id==='afg'){AF.g=t.value;$('#afl').innerHTML=flHTML()}
 else if(t.dataset.a==='got')ACT.got(t.dataset.v);
 else if(t.dataset.w==='age'||t.dataset.w==='h'||t.dataset.w==='w0')0;
 else if(t.dataset.c1==='note'){setDay(V.date,d=>{d.note=t.value.slice(0,1000)});toast('Note saved')}
 else if(t.dataset.c1==='lead'){if(mode==='demo')return;S.nt={...nt(),lead:+t.value};save('main');toast('Reminder time saved')}
 else if(t.id==='imp'&&t.files[0]){t.files[0].text().then(x=>{const j=JSON.parse(x);if(j.app!=='mizan'||!j.S?.p||typeof j.D!=='object'||Object.keys(j.D).some(d=>!/^\d{4}-\d\d-\d\d$/.test(d)))throw 0;if(taken(j.S.p.name))return toast('An account with this name already exists on this device');const id=newId();delete j.S.bio;ALL[id]={S:{...j.S,own:id},D:j.D};lsSave();openP(id)}).catch(()=>toast('This file is not a valid platform backup'));t.value=''}
 else if(t.dataset.c1==='ret'){if(mode==='demo')return;const n=+t.value,c=new Date();c.setMonth(c.getMonth()-n,1);const k=Object.keys(D).filter(d=>d.slice(0,7)<iso(c).slice(0,7)).length;const go1=()=>{S.ret=n;save('main');retain();render(true);toast('Period saved')};if(k){ACT._r=go1;askYes('Retention period',`This will delete ${N(k)} days older than the new period. This cannot be undone.`,'Delete and save','retOk')}else go1()}
 else if(t.dataset.c1==='caf'){P().cafH=+t.value;save('main');toast('Saved')}
 else if(t.dataset.set){const[id,i,j]=t.dataset.set.split(','),v=num(t.value);setDay(V.date,d=>{const w=d.wo=d.wo||{done:false},s=w.sets=w.sets||{},a=s[id]=s[id]||[];while(a.length<=+i)a.push([null,null]);a[+i][+j]=v})}
 else if(t.id==='restore'&&t.files[0])t.files[0].text().then(x=>{const j=JSON.parse(x);if(j.app!=='mizan'||!j.S?.p||typeof j.D!=='object'||Object.keys(j.D).some(d=>!/^\d{4}-\d\d-\d\d$/.test(d)))throw 0;ACT._j=j;askYes('Restore a backup',`The backup contains ${N(Object.keys(j.D).length)} days and will replace your current data.`,'Replace my data','restore2')}).catch(()=>toast('This file is not a valid platform backup'));t.id==='restore'&&(t.value='')});
{const h=location.hash.slice(1);if(VIEWS.some(v=>v[0]===h))V.view=h}
{const hot=globalThis.claude?.hot;hot?.snapshot?.(()=>({V,W,step,pid:scr==='app'&&mode!=='demo'?pid:null}));if(hot?.ready)hot.ready(boot);else boot(hot?.data||(WEB?langBack():null))}
let day0=today();setInterval(()=>{if(today()!==day0){if(V.date===day0)V.date=today();day0=today();if(!dlg.open)render(true)}else if(scr==='app'&&V.view==='today'&&S.p&&!dlg.open&&!document.hidden&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))render(true)},300000);

}