<template>
    <div>
        <form v-on:submit.prevent="crearDoctor">
            <label for="">Iddoctor</label><br>
            <input type="number" v-model="doctor.idDoctor"><br>
            <label for="">IdHospital</label><br>
            <input type="number" v-model="doctor.idHospital"><br>
            <label for="">Apellido</label><br>
            <input type="text" v-model="doctor.apellido"><br>
            <label for="">Especialidad</label><br>
            <input type="text" v-model="doctor.especialidad"><br>
            <label for="">Salario</label><br>
            <input type="number" v-model="doctor.salario">
            <button>Crear</button>
        </form>
    </div>
</template>

<script>
import ServiceDoctores from '@/service/ServiceDoctores'
const service= new ServiceDoctores();

    export default{
        name:"CreateDoctor",
        data(){
            return{
                doctor:{
                    idDoctor:0,
                    idHospital:0,
                    apellido:"",
                    especialidad:"",
                    salario:0
                }
            }
        },
        methods:{
            crearDoctor(){
                service.createDoctor(this.doctor).then(()=>{
                    this.$router.push("/");
                })
            }
        }
    }
</script>