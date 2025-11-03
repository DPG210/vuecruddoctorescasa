<template>
    <div>
         <form v-on:submit.prevent="updateDoctor()">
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
            <button>Actualizar</button>
        </form>
    </div>
</template>

<script>
import ServiceDoctores from '@/service/ServiceDoctores'
const service=new ServiceDoctores();
    export default {
        name:"UpdateDoctores",
        data(){
            return{
                doctor:{}
            }
        },
        methods:{
            updateDoctor(){
                service.updateDoctor(this.doctor).then(()=>{
                    this.$router.push("/");
                })
            }
        },
        mounted(){
            let id= this.$route.params.id;
            service.buscarDoctor(id).then((result)=>{
                this.doctor=result
            })
        }
    }
</script>