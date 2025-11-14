var app = angular.module("recipeApp", []);

app.controller("RecipeController", function ($scope) {

    // Load from localStorage
    $scope.recipes = JSON.parse(localStorage.getItem("recipes")) || [
        { title: "Hamza's Biryni", ingredients: "Rice, Chicken, Masala, dahi" },
        { title: "Rosh", ingredients: "Beef, Ghee, Salt, Masla" }
    ];

    $scope.form = {};
    $scope.editIndex = null;

    function saveData() {
        localStorage.setItem("recipes", JSON.stringify($scope.recipes));
    }

    $scope.searchFilter = function (recipe) {
        if (!$scope.searchText) return true;
        let text = $scope.searchText.toLowerCase();
        return recipe.title.toLowerCase().includes(text) ||
               recipe.ingredients.toLowerCase().includes(text);
    };

    $scope.saveRecipe = function () {
        if (!$scope.form.title || !$scope.form.ingredients) {
            alert("Please fill in both fields.");
            return;
        }

        if ($scope.editIndex !== null) {
            // Update
            $scope.recipes[$scope.editIndex] = angular.copy($scope.form);
            $scope.editIndex = null;
        } else {
            // Add
            $scope.recipes.push(angular.copy($scope.form));
        }

        saveData();
        $scope.form = {};
    };

    // Edit recipe
    $scope.editRecipe = function (index) {
        $scope.form = angular.copy($scope.recipes[index]);
        $scope.editIndex = index;
    };

    // Delete recipe
    $scope.deleteRecipe = function (index) {
        if (confirm("Are you sure you want to delete this recipe?")) {
            $scope.recipes.splice(index, 1);
            saveData();
        }
    };
});
