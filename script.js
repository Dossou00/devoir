let menbres = [];
document.getElementById("Enregistrer")
document.getElementById("En").addEventListener("click", function(){ 
    event.preventDefault()
    document.getElementById("az").innerHTML = '<input type="text" id="nom" placeholder="Nom"><br>'+ 
    '<input type="email" id="email" placeholder="nom@domaine.com"><br>' + 
    '<input type="password" id="passe" placeholder="mot de passe"><br>'+ 
    '<br><button id="ok" type="submit">ajouter</button><br>'+
    '<br><button id="An">Annuler</button>' 
    afficherMenbres();
    document.getElementById("formMenbres") 
    document.getElementById("An").addEventListener("click", function(){ 
      document.getElementById("az").innerHTML=""
       })
       document.getElementById("ok")
       document.getElementById("ok").addEventListener("click", function() { 
        event.preventDefault();
        let nom = document.getElementById("nom").value;    
      let email = document.getElementById("email").value;   
       let passe = document.getElementById("passe").value;
      if (nom === "" || email === "" ||  passe === "") {
         alert("Veuillez remplir tous les champs.");       
          return;  
          }
   let nouvelMenbre = {
      nom: nom,       
   email: email,       
 passe: passe,
    };  
     menbres.push(nouvelMenbre);    
     afficherMenbres(); 
       document.getElementById("nom").value=""
       document.getElementById("email").value=""
       document.getElementById("passe").value="" 
       document.getElementById("formMenbre").reset(); 
       });
      })
     function afficherMenbres() { 
       let liste = document.getElementById("listeMenbres");
      liste.innerHTML = "";
      menbres.forEach(function(menbre,index) {
       liste.innerHTML += `
     <tr classe="menbre">
     <td>${index+1}</td>
     <td> ${menbre.nom}</td> 
      <td> ${menbre.email}</td>            
      <td> ${menbre.passe}</td> 
      <td>
          <button id="Mo" onclick="modifierMenbre(${index})">Modifier</button>
         <button id="Su" onclick="supprimerMenbre(${index})">Supprimer</button> 
         </td>
         </tr>
          `;
           });
          } 
           function modifierMenbre(index) {
            let nouveauNom = prompt("Entrez le nouveau nom :");
        if (nouveauNom !== null && nouveauNom.trim() !== "") { 
             menbres[index].nom = nouveauNom;
              afficherMenbres();
              }
               }
               function supprimerMenbre(index) {
               let confirmation = confirm("Voulez-vous supprimer cet nom ?");
                  if (confirmation) {
                     menbres.splice(index, 1);
                       afficherMenbres();
                         }
                           }