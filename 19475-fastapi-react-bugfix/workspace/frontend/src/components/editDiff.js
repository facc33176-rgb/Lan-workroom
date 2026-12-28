// Turn the edit form into a PATCH body that only carries fields the user changed.
// An emptied category becomes null (clears it); price and reorder level are numbers.
export function buildPatch(original, form) {
  const patch = {}
  if (form.name.trim() !== original.name) patch.name = form.name.trim()
  const cat = form.category.trim() === '' ? null : form.category.trim()
  if (cat !== original.category) patch.category = cat
  if (form.description !== original.description) patch.description = form.description
  const price = Number(form.price)
  if (price !== original.price) patch.price = price
  const reorder = Number(form.reorder_level)
  if (reorder !== original.reorder_level) patch.reorder_level = reorder
  return patch
}
