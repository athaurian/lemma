---
id: dm1-notes-rosen-discrete-math-8e-c0194-q68
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 68
question_label: '2.5 #20'
points: null
language: en
topics:
- sets
- functions-and-sequences
difficulty: 1
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q028
---

## Problem

Show that if $|A| = |B|$ and $|B| = |C|$, then $|A| = |C|$.

## Hint

Compose the two bijections.

## Solution

Let $f: A \to B$ and $g: B \to C$ be one-to-one correspondences. Then $g \circ f: A \to C$ is a bijection: it is injective as a composition of injections and surjective as a composition of surjections. Hence $|A| = |C|$.
