var app={
    data(){
        return{
            products:[],
            fetchUrl:'products.json',
            isCartVisible: false,
            Cart:[],
        }
    },

    mounted(){
        fetch(this.fetchUrl)
        .then(res=> res.json())
        .then(data=>{
            this.products=data;
            console.log('Products loaded:', this.products)
        })
    },

    methods:{
        addToCart(product) {
            let checkCart= this.Cart.some(function(item){
                return item.product.id==product.id
            }) 
            if(!checkCart){
                this.Cart.push({
                    product:product,
                    quatity:1,
                })
            }else{
                 this.Cart.find(function(item){
                return item.product.id==product.id
                    
                }).quatity++
            }
        },

        deleteCart(item){
        // Delete-item
            var idx=this.Cart.findIndex(function(searchIdx){
                return searchIdx.product.id==item.product.id
            })
            this.Cart.splice(idx , 1)
        }

    }
}
Vue.createApp(app).mount('#app');