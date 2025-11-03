<template>
    <div>
        <h1>La casa de los Doctores</h1>
        <table>
            <thead>
                <tr>
                    <th>idDoctor</th>
                    <th>idHospital</th>
                    <th>apellido</th>
                    <th>especialidad</th>
                    <th>salario</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="doctor in doctores" :key="doctor">
                    <td>{{doctor.idDoctor}}</td>
                    <td>{{doctor.idHospital}}</td>
                    <td>{{doctor.apellido}}</td>
                    <td>{{doctor.especialidad}}</td>
                    <td>{{doctor.salario}}</td>
                    <router-link :to="'/update/'+doctor.idDoctor">Update</router-link>
                    <td>
                        <button @click="deleteDoctor(doctor.idDoctor)">Delete</button>
                    </td>
                </tr>
            </tbody>
        </table>

    </div>
</template>

<script>
import ServiceDoctores from '@/service/ServiceDoctores'
const service= new  ServiceDoctores();
    export default{
        name:"HomeDoctores",
    
    data(){
        return{
            doctores:[],
            id:""
         }
        },
        methods:{
            deleteDoctor(id){
                service.deleteDoctor(id).then(()=>{
                    service.getDoctores().then((result)=>{
                        this.doctores=result;
                    })
                })
            }
        },
        mounted(){
            service.getDoctores().then(result=>{
                this.doctores=result
            })
        }
    }
</script>