function updateProfile(){

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let bio=document.getElementById("bio").value;

let image=document.getElementById("image").value;


document.getElementById("previewName").innerHTML=
name;

document.getElementById("previewEmail").innerHTML=
email;

document.getElementById("previewBio").innerHTML=
bio;


if(image!=""){
document.getElementById("previewImage").src=image;
}

}