export interface ILoginUser{
    email : string,
    password : string
}

export interface IRegisterUser{
    email : string,
    password : string,
    userRole  :'Admin' |'Buyer' |'SuperAdmin'
}