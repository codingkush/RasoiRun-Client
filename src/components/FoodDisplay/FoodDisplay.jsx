import React, { useContext, useEffect, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({category, searchText}) => {

        // OLD: only foodList was consumed
        // const {foodList} = useContext(StoreContext);
        // ADDED: now also consume loading and error flags from context
        const {foodList, loadingFoods, foodsError} = useContext(StoreContext);

        // ADDED: show rotating loading messages while food list is being fetched
        const [loadingMessage, setLoadingMessage] = useState("Cooking up something tasty...");
        useEffect(() => {
          if (!loadingFoods) return;
          // messages to rotate through while loading
          const messages = [
            "Cooking up something tasty...",
            "Plating deliciousness — hang tight!",
            "Warming up the kitchen...",
            "Fetching mouth-watering options...",
            "Our chefs are preparing today's specials...",
          ];
          let idx = 0;
          setLoadingMessage(messages[idx]);
          const id = setInterval(() => {
            idx = (idx + 1) % messages.length;
            setLoadingMessage(messages[idx]);
          }, 2200); // rotate every 2.2s
          return () => clearInterval(id);
        }, [loadingFoods]);

        if (loadingFoods) {
            return (
                <div className="container">
                    {/* ADDED: aria-live for screen readers so loading status is announced */}
                    <div className="row" aria-live="polite" role="status">
                        <div className="text-center mt-4 w-100">
                            {/* ADDED: spinner + rotating message */}
                            <div>
                                <div className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                            </div>
                            <h4>{loadingMessage}</h4>
                        </div>
                    </div>
                </div>
            );
        }

        // ADDED: show a friendly error message if fetch failed
        if (foodsError) {
            return (
                <div className="container">
                    <div className="row">
                        <div className="text-center mt-4 w-100">
                            <h4>Something went wrong: {foodsError}</h4>
                        </div>
                    </div>
                </div>
            );
        }

        // existing filtering logic (unchanged)
        const filteredFoods = foodList.filter(food => (
                (category === 'All' || food.category === category) &&
                food.name.toLowerCase().includes(searchText.toLowerCase())
        ));
    return (
        <div className="container">
                <div className="row">
                        {filteredFoods.length > 0 ? (
                                filteredFoods.map((food, index) => (
                                        <FoodItem key={index} 
                                                name={food.name} 
                                                description={food.description}
                                                id={food.id}
                                                imageUrl={food.imageUrl}
                                                price={food.price} />
                                ))
                        ) : (
                                <div className="text-center mt-4">
                                        <h4>No food found.</h4>
                                </div>
                        )}
                </div>
        </div>
    )
}

export default FoodDisplay;