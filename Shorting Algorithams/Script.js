console.log('jai shree ram');
//ab sortinng methods dekhenge -- sort matlab jaise 132 hai to 123 karenge to ye sort ho gya yahi karne ke dher sare trike dekhenge.

//Buble sort --- es method me ham apne 1st element ko buble kante hai or use uski sahi jagaha par lekar jate hai jaise 1 3 2 5 4 hai to 1 to sahi jagaha par hai 3 ko sahi jagaha par le jane ke lye ham chack karenge ki kya uske bagal vali val usase chhoti hai to swap kar do. ab 12354 ho jayga aise 5 ko sahi jagaha par le jaynge toye hai buble sort method.
//logic example -- 
//[10,5,1,12,3]

//phase 1  --- 
//10 > 5 yas so swap 
//5 10 1 12 3
//10 > 1 yas so swap 
//5 1 10 12 3
//10>12 se No
//12 > 3 se yas so swap 
//5 1 10 3 12 //12 ab sahi jagaha par aagya hai ye hai.

// [5,1,10,3,12]
//phase 2 
//5>1 se yas so swap
//1,5,10,3,12
//5>10 se No 
//10 > 3 se Yas so swap
//1,5,3,10,12


// [1,5,3,10,12]
//phase 3 
//1>5 se No 
//5>3 yas so swap 
//1,3,5,10,12
//5>10 se No

//[1,3,5,10,12]
//Pase 4 
//1>3 se No 
// [1,3,5,10,12] //bas ba ham esase aage nhi jaynge jab hamare array me 5 elements hai or hamne 4 ko sort kar diya hai to ak jo bacha hai to autometicly sort ho chuka hoga. matlab agar hamare pas n length of array hai tohame use n-1 tak hi sort karna hai.






//Select  Sort Method --- 
//Esme ham alag se ak min variable lenge taki us value ko sort karke array ke start me dal sake Nhi samajh aay janta hu --- 
//[5,1,12,13,7] ya aaray hai hamare pass. hame esko left se sort karte huaay aana hai.
//ham ak min = i yani m = 5 hoga 1st element ab ham 2nd loop me chack karenge i + Val yani 1 se ki ya 5 > 1 se to ha bada hai ! agar bada hai to min ko swap mar do i se yani [1,5,12,13,7] ho jayga or i++;
//ab next round me 5 > 12 se nhi | kya 5 > 13 se nhi | kya 5 > 7 se nhi | kuchh nhi mila to i++
//ab next round firse 12 > 13 se nhi | kya 12 > 7 se ha to swap mar do ab [1,5,7,13,12] i++
//ab 13 > 12 se ha to swap mar do [1,5,7,12,13] ab eske aage nhi chack karna hai matlab hame n-1 tak chalna hai or second loop last tak chalega. bas sorting ho chuki hai.
