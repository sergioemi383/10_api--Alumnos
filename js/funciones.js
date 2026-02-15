const inst = Vue.createApp({
    created(){
        this.cargarPersonajes();
    },
    data(){
        return{
            personajes: [],
            personajesFiltrados: [],
            seleccionarCategoria: 'Todos'
        }
    },
    methods:{
        cargarPersonajes(){
            axios.get("https://dragonball-api.com/api/characters?limit=10")
            .then(respuesta =>{
                this.personajes = respuesta.data.items;
                this.personajesFiltrados = this.personajes;
            })
            .catch(error =>{
                console.error("Error al consumir API:", error);
            });
        },
        filtrarPorCategoria(categoria){
            this.seleccionarCategoria = categoria;
            if(categoria === 'Todos'){
                this.personajesFiltrados = this.personajes;
            } else {
                this.personajesFiltrados = this.personajes.filter(personaje =>
                    personaje.race === categoria
                );
            }
        },
        verDetalle(personaje){
            const ventana = window.open(
                "",
                "_blank",
                "width=700,height=600"
            );
            ventana.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>${personaje.name}</title>
                    <link rel="stylesheet" href="css/bootstrap.min.css">
                </head>
                <body class="p-4">
                    <div class="container">
                        <h2 class="text-center mb-4">${personaje.name}</h2>
                        <div class="text-center">
                            <img src="${personaje.image}" width="250">
                        </div>
                        <hr>
                        <p><strong>Raza:</strong> ${personaje.race}</p>
                        <p><strong>Género:</strong> ${personaje.gender}</p>
                        <hr>
                        <h5>Descripción:</h5>
                        <p>${personaje.description}</p>
                    </div>
                </body>
                </html>
            `);
            ventana.document.close();
        }
    }
});
inst.mount("#contenedor");