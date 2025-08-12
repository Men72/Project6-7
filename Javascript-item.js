    document.addEventListener('DOMContentLoaded', () => {
        // For each product card
        document.querySelectorAll('.item-order').forEach(item => {
            let count = 0;
            const minusBtn = item.querySelector('.minus-btn');
            const plusBtn = item.querySelector('.plus-btn');
            const counterDisplay = item.querySelector('.counter-display');
            const buyNowBtn = item.querySelector('button[type="button"]'); // Select the Buy Now button

            function updateDisplay() {
                counterDisplay.textContent = count;
            }

            minusBtn.addEventListener('click', () => {
                if (count > 0) count--;
                updateDisplay();
            });

            plusBtn.addEventListener('click', () => {
                count++;
                updateDisplay();
            });

            // Connect Buy Now button to the counter
            buyNowBtn.addEventListener('click', () => {
                // Only proceed if the count is greater than 0
                if (count > 0) {
                    alert(`You are buying ${count} item(s) of "${item.querySelector('h2').textContent}"`);
                    
                    // Reset the counter after a purchase
                    count = 0;
                    updateDisplay();
                } else {
                    alert('Please select at least one item to buy.');
                }
            });

            updateDisplay();
        });
    });
