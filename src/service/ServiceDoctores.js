import Global from "@/Global";
import axios from "axios";

export default class ServiceDoctores {
    getDoctores(){
        return new Promise (function(resolve){
            var request="api/doctores";

            axios.get(Global.apiDoctores+request).then(response=>{
                console.log("Cargarndo doctores")
                resolve(response.data)
            })
        })
    }
    createDoctor(doctor){
        return new Promise (function(resolve){
            var request="api/doctores";
            axios.post(Global.apiDoctores+request,doctor).then(response=>{
                console.log("Creando doctor");
                resolve(response);
            })
        })
    }
    deleteDoctor(id){
        return new Promise(function(resolve){
            var request="api/doctores/"+id;

            axios.delete(Global.apiDoctores+request).then(response=>{
                console.log("Borrando");
                resolve(response)
            })
        })
    }
    updateDoctor(doctor){
        return new Promise (function(resolve){
            var request="api/doctores";
            axios.put(Global.apiDoctores+request,doctor).then(response=>{
                console.log("Creando doctor");
                resolve(response);
            })
        })
    }
    buscarDoctor(id){
        return new Promise (function(resolve){
            var request="api/doctores/"+id;

            axios.get(Global.apiDoctores+request).then(response=>{
                console.log("Cargarndo doctores")
                resolve(response.data)
            })
        })
    }
}