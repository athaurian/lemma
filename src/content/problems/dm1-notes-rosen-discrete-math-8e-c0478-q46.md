---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q46"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 46
question_label: "46"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q46.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In how many ways can a dozen books be placed on four distinguishable shelves

a) if the books are indistinguishable copies of the same title?

b) if no two books are the same, and the positions of the books on the shelves matter? [Hint: Break this into 12 tasks, placing each book separately. Start with the sequence 1, 2, 3, 4 to represent the shelves. Represent the books by $b_i$, $i = 1, 2, \ldots, 12$. Place $b_1$ to the right of one of the terms in 1, 2, 3, 4. Then successively place $b_2$, $b_3$, $\ldots$, and $b_{12}$.]

## Hint

For (a) distribute 12 identical books among 4 shelves. For (b) follow the hint: the $k$-th distinct book can be inserted to the right of any shelf marker or any previously placed book.

## Solution

**a)** With indistinguishable books only the shelf counts matter:

$$\binom{12 + 4 - 1}{4 - 1} = \binom{15}{3} = \boxed{455}.$$

**b)** Place the books one at a time as the hint describes. Before placing $b_1$ there are 4 terms (the shelf markers 1, 2, 3, 4), so $b_1$ has 4 positions. After $k-1$ books are placed there are $4 + (k-1)$ terms, so $b_k$ has $4 + k - 1 = k + 3$ positions. The product is

$$4 \cdot 5 \cdot 6 \cdots 15 = \frac{15!}{3!} = \boxed{217945728000}.$$
