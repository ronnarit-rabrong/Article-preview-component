document.addEventListener('DOMContentLoaded', function(){
	const btnShare = document.querySelector('#card__btn__share');
	const cardShare = document.querySelector('#card__description__share');

	if(cardShare && cardShare){
		btnShare.addEventListener('click', () => {
			cardShare.classList.toggle('hidden');
		})
	}
})
