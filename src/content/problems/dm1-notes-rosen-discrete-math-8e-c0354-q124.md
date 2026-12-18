---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q124"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 39
question_label: "39**"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Can you use the well-ordering property to prove the statement: "Every positive integer can be described using no more than fifteen English words"? Assume the words come from a particular dictionary of English. [Hint: Suppose that there are positive integers that cannot be described using no more than fifteen English words. By well ordering, the smallest positive integer that cannot be described using no more than fifteen English words would then exist.]

## Hint

Count the words of the phrase in the hint: it is itself a description in fifteen words, so it would describe the integer it says cannot be described. This is Berry's paradox, and it shows that "described by fifteen English words" is not a well-defined predicate.

## Solution

No, the argument is not a valid proof. If we assume some positive integer cannot be described in at most fifteen English words, the well-ordering property would give a least such integer $m$, and $m$ would then be described by the phrase

"the smallest positive integer that cannot be described using no more than fifteen English words".

Counting words: the(1) smallest(2) positive(3) integer(4) that(5) cannot(6) be(7) described(8) using(9) no(10) more(11) than(12) fifteen(13) English(14) words(15) - exactly fifteen words. So $m$ both can and cannot be described in fifteen words, a contradiction.

The resolution is that "described by no more than fifteen English words" is not a precisely defined mathematical predicate: description depends on context, ambiguity, and on the very phrase doing the describing. So the set in the hint is not a well-defined set and the well-ordering property cannot be applied to it. The argument is Berry's paradox, and it shows that the naive notion of describability has to be made formal (for example, relative to a fixed formal language) before well-ordering can say anything about it.
