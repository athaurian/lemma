---
id: "dm1-slides-himpunan-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - himpunan"
paper_slug: "dm1-slides-himpunan"
question_number: 5
question_label: "Slide 17"
points: null
language: "id"
topics:
  - "predicate-logic"
  - "sets"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-himpunan-q05.py"
source_files:
  - "md_01/slides/himpunan.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide example on truth sets of predicates; the worked P(x) item is given on the slide and the Q(x), R(x) items are the task."
---

## Problem

Contoh:

- $P(x)$: "$|x| = 1$", domain $x$ adalah bilangan bulat.
  Truth set dari $P(x)$ adalah $\{-1, 1\}$
- Tentukan truth set dari $Q(x)$ and $R(x)$, di mana domain $x$ adalah bilangan bulat dan $Q(x)$: "$x^2 = 2$," dan $R(x)$: "$|x| = x$" ?

## Hint

The truth set collects every domain element that makes the predicate true. For $Q$, ask which integers square to $2$. For $R$, split by the sign of $x$.

## Solution

The truth set of a predicate is the subset of the domain on which it is true.

**$Q(x)$: $x^2 = 2$.** The only real solutions are $x = \sqrt{2}$ and $x = -\sqrt{2}$, and neither is an integer. Over the integer domain the truth set is empty:
$$\{x \in \mathbb{Z} \mid x^2 = 2\} = \boxed{\emptyset}.$$

**$R(x)$: $|x| = x$.** For $x \ge 0$ we have $|x| = x$, and for $x < 0$ we have $|x| = -x > x$. Over the integers the truth set is the set of non-negative integers:
$$\{x \in \mathbb{Z} \mid |x| = x\} = \boxed{\{0, 1, 2, 3, \ldots\}}.$$
