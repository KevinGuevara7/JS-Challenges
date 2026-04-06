class Person { //encapsulamiento de los atributos persona
   #namePerson
   #identificationPerson
   #agePerson
   #emailPerson
   #dateOfBirthPerson
   constructor(namePerson, identificationPerson, agePerson, emailPerson, dateOfBirthPerson){ 
      this.#namePerson = namePerson;
      this.#identificationPerson = identificationPerson;
      this.#agePerson = agePerson;
      this.#emailPerson = emailPerson;
      this.#dateOfBirthPerson = dateOfBirthPerson;
   }
   //getters de los atributos persona
   getNamePerson(){ return this.#namePerson; }
   getIdentificationPerson(){return this.#identificationPerson}
   getAgePerson(){return this.#agePerson}
   getEmailPerson(){return this.#emailPerson}
   getDateOfBirthPerson(){return this.#dateOfBirthPerson}
   
   //setters de los atributos
   setNamePerson(newNamePerson){ this.#namePerson = newNamePerson}
   setIdentificationPerson(newIdentificationPerson){this.#identificationPerson = newIdentificationPerson}
   setAgePerson(newAgePerson){this.#agePerson = newAgePerson}
   setEmailPerson(newEmailPerson){this.#emailPerson = newEmailPerson}
   setDateOfBirthPerson(newDateOfBirthPerson){this.#dateOfBirthPerson = newDateOfBirthPerson}
   //Insertamos metodo presentarse
   presentarse(){
      throw new Error("Metodo no implementado");
      
   }
   mostrarInformacion(){
      throw new Error("Metodo no implementado");
      
      
   }

}

//Creamos la clase Estudiantes en nuestro sistema de Gestion Escolar

//Hereda de Person
class Students extends Person{
   #bloodType
   #addres
   #sex
   #maritalStatus
   constructor(namePerson,identificationPerson,agePerson,emailPerson,dateOfBirthPerson,bloodType,addres,sex,maritalStatus){
      super(namePerson,identificationPerson,agePerson,emailPerson,dateOfBirthPerson)
      this.#bloodType =bloodType;
      this.#addres =addres;
      this.#sex = sex;
      this.#maritalStatus =maritalStatus;
   }
   //getters
   getBloodType(){return this.#bloodType}
   getAddres(){return this.#addres}
   getSex(){return this.#sex}
   getMaritalStatus(){return this.#maritalStatus}
   //setters
   setBloodType(newBloodType){this.#bloodType = newBloodType}
   setAddres(newAddres){this.#addres = newAddres}
   setSex(newSex){this.#sex = newSex}
   setMaritalStatus(newMaritalStatus){this.#maritalStatus = newMaritalStatus}

   //Metodo presentarse heredado de person
   presentarse(){
      console.log("Hello, I'm a student my name is "+ getNamePerson());
      
   }
}

console.log(Students.presentarse())