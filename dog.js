class Dog{
    barking;
    energy;
    protectiveness;
    trainability;
    image_link;
    name;
    constructor(dogDetails){
        this.name=dogDetails.name;
        this.barking=dogDetails.barking;
        this.energy=dogDetails.energy;
        this.protectiveness=dogDetails.protectiveness;
        this.trainability=dogDetails.trainability;
        this.image_link = dogDetails.image_link
    }
    getName(){
        return `${this.name}`
    }
    getBarkingStars(){
        return `images/estrella-${this.barking}.png`;
    };
    getEnergyStars(){
        return `images/estrella-${this.energy}.png`
    };
    getProtectivenessStars(){
        return `images/estrella-${this.protectiveness}.png`
    };
    getTrainabilityStars(){
        return `images/estrella-${this.trainability}.png`
    };
    getImageLink(){
        return this.image_link
    }
};

let hasmore=true;
let currentOffset=0;
let loading=false;
let results=[];
let resultsAll;
let searchingState='no-search';
let previousSearch;
let dogResultsHTML='';
let scrollTimeout;
displayResults(searchingState);

function displayResults(searchingState){
    document.querySelector('.results-container').style.display='none';
    document.querySelector('.no-search').style.display='none';
    document.querySelector('.no-results').style.display='none';
    document.querySelector('.load').style.display='none';

    if (searchingState=='results-container'){
        document.querySelector('.results-container').style.display='grid';

    } else if (searchingState=='no-results'){
        document.querySelector('.no-results').style.display='flex';
        
    } else if( searchingState=='no-search'){
        document.querySelector('.no-search').style.display='flex'
        
    }
};

let imputBarking=document.getElementById('barking-filter');
let imputEnergy=document.getElementById('energy-filter');
let imputProtectiveness=document.getElementById('protectiveness-filter');
let imputTrainability=document.getElementById('trainability-filter');
let imputName = document.querySelector('.name-imput');
let buttonSearch = document.getElementById('buscar-buttom');
let dogName;
let dogTrainability;
let dogProtectiveness;
let dogEnergy;
let dogBarking;
let newSearch;
buttonSearch.addEventListener('click',(event)=>{
    
        dogName=imputName.value;
        dogTrainability=imputTrainability.value;
        dogProtectiveness=imputProtectiveness.value;
        dogEnergy=imputEnergy.value;
        dogBarking=imputBarking.value;
        newSearch=[dogName,dogTrainability,dogProtectiveness,dogEnergy,dogBarking];
        
        if (previousSearch!=newSearch){
            currentOffset=0;
            dogResultsHTML=''; 
            resultsAll='';
            previousSearch=newSearch
        }
            
        loadDogsInfo(dogName,dogTrainability,dogProtectiveness,dogEnergy,dogBarking)
    
});

const apiKey = '1i3dwnD5wKq7gJ8rhWmBZJ01fsXbDfwOXDI9t0Aq';
 // Reemplaza con la URL real
const urlBase = 'https://api.api-ninjas.com/v1/dogs';

function loadDogsInfo(dogName,dogTrainability,dogProtectiveness,dogEnergy,dogBarking){
//    document.querySelector('.load').style.display='block';
//const url = 'https://api.api-ninjas.com/v1/dogs?name=Shih%20Tzu';
    const dogNameURI=encodeURIComponent(dogName)
    const url= `${urlBase}?offset=${currentOffset}&name=${dogNameURI}&trainability=${dogTrainability}&protectiveness=${dogProtectiveness}&energy=${dogEnergy}&barking=${dogBarking}`;
    fetch(url, {
    method: 'GET', // o POST según corresponda
    headers: {
        'X-API-Key': apiKey,
        'Content-Type': 'application/json'
    }
    })
    .then(response => {
        if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('Datos recibidos:', data);
        loading=false;
        results=data.map((individualResults)=>{
            return new Dog(individualResults)
        });
        if (results.length>0){
            loading=true;
            hasmore=true;
            resultsAll+=results;
            currentOffset+=20;
            
            
        } else if(results.length===0){
            hasmore=false;
            
        }
    
    renderDogs();
    scrollDisplay();
    
    })
    .catch(error => {
        console.error('Error en la solicitud:', error);
    });
};
function renderDogs(){
    // 
    results.forEach((dog)=>{
        dogResultsHTML+=`
              <div class="dog-individual-results"> 
                <img src="${dog.getImageLink()}" class="dog-individual-image">
                <span class="text-container">
                    <span class="dog-name">${dog.getName()} </span>
        
                        <ul class="stars-container">
                            <li>
                                Barking: <img src="${dog.getBarkingStars()}">
                            </li>
                            <li>
                                Energy: <img src="${dog.getEnergyStars()}">
                            </li>
                            <li>
                                Protectiveness: <img src="${dog.getProtectivenessStars()}">
                            </li>
                            <li>
                                Trainability: <img src="${dog.getTrainabilityStars()}">
                            </li>
                        </ul>
                    
                </span>
            </div>
        `
    });

    if(resultsAll.length===0){
        searchingState='no-results';
        displayResults(searchingState);
    } else if (resultsAll.length>0){
        searchingState='results-container';
        displayResults(searchingState);
        document.querySelector('.results-container').innerHTML=dogResultsHTML;
    }
    
};

function scrollDisplay(){
    window.addEventListener('scroll', () => {
        if (scrollTimeout) return;
        scrollTimeout = setTimeout(() => {
            const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
            if (scrollTop + clientHeight >= scrollHeight - 200 && hasmore && loading ) {
                loadDogsInfo(dogName,dogTrainability,dogProtectiveness,dogEnergy,dogBarking);
                document.querySelector('.load').style.display='block';
                
            }
            
            scrollTimeout = null;
        }, 2000);
    
});
}
