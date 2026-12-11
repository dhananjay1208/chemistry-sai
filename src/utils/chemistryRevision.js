import './clue-revision.js'
import { clues, reserve, nextByClue } from '../data/revisionQuestions.js'

export const chemistryRevision = window.SaiClueRevision.create({
  slug: 'sai-chemistry-chapters',
  clues,
  questions: reserve,
})

const superscript = Object.fromEntries([...'+-–−0123456789'].map((s, i) => [s, [...'⁺⁻⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'][i]]))
const subscript = Object.fromEntries([...'0123456789'].map((s, i) => [s, [...'₀₁₂₃₄₅₆₇₈₉'][i]]))

function plainText(html) {
  const template = document.createElement('template')
  template.innerHTML = html
  for (const node of template.content.querySelectorAll('sup, sub')) {
    const characters = node.localName === 'sup' ? superscript : subscript
    node.replaceWith(Array.from(node.textContent, s => characters[s] ?? s).join(''))
  }
  for (const br of template.content.querySelectorAll('br')) br.replaceWith(' ')
  return template.content.textContent.trim()
}

export function recordChemistryChoice(q, pick) {
  if (!q.revision) return
  const tags = q.revision.missClues
  const explanation = plainText(q.explain)
  chemistryRevision.record('question:' + q.revision.id, pick, {
    stem: plainText(q.q),
    options: q.options.map(plainText),
    answer: q.answer,
    missClues: tags.map(id => id && 'chem.' + id),
    miss: tags.map(id => id ? explanation + ' ' + nextByClue[id] : ''),
  })
}
