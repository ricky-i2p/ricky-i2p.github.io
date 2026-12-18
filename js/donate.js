document.querySelectorAll('.copy-btn').forEach(function (button) {
	button.addEventListener('click', function () {
		var target = document.getElementById(button.dataset.target);
		navigator.clipboard.writeText(target.textContent.trim()).then(function () {
			button.textContent = 'Copied!';
			setTimeout(function () {
				button.textContent = 'Copy address';
			}, 1500);
		});
	});
});