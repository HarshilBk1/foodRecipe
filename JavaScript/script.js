
const getLists = () => {
    fetch('https://dummyjson.com/recipes')
        .then(res => res.json())
        .then(data => {
            console.log('Data', data.recipes);

            let row = document.getElementById('row');
            let str = "";

            data.recipes.forEach(recipe => {
                str += `
                    <div class="col-4 pe-5 mb-5 position-relative">
                        <a href="#" class="food-link" data-id="${recipe.id}">
                            <div class="foodCard">
                                <img src="${recipe.image}" alt="${recipe.name}">
                            </div>
                            <div class="lable text-center text-white fs-6">
                                ${recipe.name}
                            </div>
                        </a>
                    </div>
                `;
            });

            row.innerHTML = str;

            // Add event listener to each link
            document.querySelectorAll('.food-link').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const id = e.currentTarget.getAttribute('data-id');
                    localStorage.setItem('yourFood', id);
                    window.location.href = 'details.html';
                });
            });
        })
        .catch((error) => {
            console.log('ERROR', error);
        });
};

getLists();



 const id = localStorage.getItem('yourFood');
    if (id) {
      fetch(`https://dummyjson.com/recipes/${id}`)
        .then(res => res.json())
        .then(recipe => {
          document.getElementById('foodContainer').innerHTML = `
            <div class="row">
              <div class="col-4">
                <img src="${recipe.image}" alt="${recipe.name}" width="100%">
              </div>
              <div class="col-8">
                <h2 style="color: darkorange;">${recipe.name}</h2>
                <p class = "text-white">${recipe.ingredients.join(', ')}</p>
                <p style = "color: rgba(131, 129, 129, 1);"><b>Meal Type:</b> ${recipe.mealType}</p>
                <p class = "text-warning"><b>Rating :   </b>${recipe.rating}</p>
                
                <p style = "color: rgba(131, 129, 129, 1);"><b>Instructions:</b> ${recipe.instructions}</p>
              </div>
            </div>
          `;
        })
        .catch(err => console.error('Error loading food details:', err));
    } else {
      document.getElementById('foodContainer').innerHTML = '<h3>No recipe selected.</h3>';
    }