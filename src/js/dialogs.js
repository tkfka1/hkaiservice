// Native <dialog> helpers.

/** Open as modal. Focuses the dialog itself (no ring on a button the user did not choose) unless a field has autofocus. */
export function openDialog(d) {
  if (!d || d.open) return;
  d.showModal();
  if (!d.querySelector("[autofocus]")) { d.tabIndex = -1; d.focus(); }
}

/** Delegated, so dialogs added later also close when the backdrop is clicked. */
export function initDialogs() {
  document.addEventListener("click", (e) => {
    const d = e.target;
    if (d instanceof HTMLDialogElement && d.open && d.matches(".hk-dialog, .hk-palette")) d.close("cancel");
  });
}
