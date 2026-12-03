import superCatPages from "@/data/cms/categoryPages";
import { defineStore } from "pinia";

export const useCmsStore = defineStore("cms", {
    state: ()=>{
        superCatPages
    },

    getters : {
        getCategoryPages: (state) => state.superCatPages
    },

    actions : {
        getNameAndIdOfCats(){
            return superCatPages.map(element => {
                return {catPageName : element.suparCatName, catPageId : element.superCatId}
            })
        },

        findCatPage(catPageId){
            return superCatPages.find(element => element.superCatId === catPageId)
        }
    }
    
})