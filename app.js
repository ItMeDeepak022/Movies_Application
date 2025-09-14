let MainContainer=document.querySelector(".container");
  

let getMovies=async(ApiUrl='')=>{
   
    // let data= await Resapi.json();
    // console.log(data.results);
    let url='';
    if(ApiUrl==''){
      url=`https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1`;
    }
    else{
      url=`https://api.themoviedb.org/3/search/movie?api_key=04c35731a5ee918f014970082a0088b1&query=${ApiUrl}`;
      
    }

     let Resapi= await fetch(url);
     let {results}=await Resapi.json(); //Object distructuring
    
    let movieItem='';

       results.forEach(obj => {

        movieItem+=`<div class="movie-card">
      <img src="https://image.tmdb.org/t/p/w500/${obj.poster_path}" alt="Spirited Away">
      <div class="movie-info">
        <h3>${obj.original_title}</h3>
        <p class="rating">${obj.vote_average}</p>
        <p class="description">${obj.overview}</p>
        <p class="RD"><b>Release Date</b> ${obj.release_date}</p>
      </div>
     </div>`;
});
MainContainer.innerHTML=movieItem;
   

}
// show manual populer Movies
  getMovies();


  // For serch by user 

  let SearchInput=document.querySelector('header input');
  SearchInput.addEventListener("input",()=>
  {
    getMovies(SearchInput.value.trim())
    console.log(SearchInput.value)
    
  });
  
 
 
