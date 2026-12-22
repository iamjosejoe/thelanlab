(() => {
	document.querySelectorAll('.prose pre').forEach((pre) => {
		if (pre.parentElement?.classList.contains('code-block-wrapper')) return;
		const wrapper = document.createElement('div');
		wrapper.className = 'code-block-wrapper';
		pre.parentNode?.insertBefore(wrapper, pre);
		wrapper.appendChild(pre);

		const btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'copy-button';
		btn.textContent = 'Copy';
		btn.setAttribute('aria-label', 'Copy code to clipboard');

		btn.addEventListener('click', async () => {
			const code = pre.querySelector('code')?.innerText ?? pre.innerText;
			try {
				await navigator.clipboard.writeText(code);
				btn.textContent = 'Copied';
				btn.classList.add('copied');
				setTimeout(() => {
					btn.textContent = 'Copy';
					btn.classList.remove('copied');
				}, 1800);
			} catch {
				btn.textContent = 'Failed';
				setTimeout(() => {
					btn.textContent = 'Copy';
				}, 1800);
			}
		});

		wrapper.appendChild(btn);
	});
})();
