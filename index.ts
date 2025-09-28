// let username="ruwani";
// username=34; //dan kalin wge neme compile errors enawa

let username:String = "ruwani" //:String <--- mekata kiyanne type definition

let age:number=10;
let isAdmin:boolean=true;
let anything:any=" ";//onama type ekak daganna puluwan
anything=1233;

//tuple
let user :[String,number]=["hi....!",678]

//array
let numbers:number[]=[1,2,3,4,5,6]
let names:string[]=["a","b","c"]

//enum
enum Color{
    RED,GREEN,BLUE
}

let book_color:Color = Color.RED
interface User {
    name:String
    age:number
    email?:String //?optional feild ekak,value eka dana eka compulsory nehe
}

let userDetails:User = {
    name:"ruwani",
    age:12
}                                  

type Student={
    name:String,
    age:number,
    email?:String
}

//------------------------------------

//union
let value:number | String | boolean = 100;
value="100"
value=true

//functions
function add(x: number, y:number): number{
    return x + y
}

const test = (a:String,b?:number): boolean => {
    return true;
}

test(" ")
test(" ",56)

