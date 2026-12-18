---
id: "dm1-slides-himpunan-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - himpunan"
paper_slug: "dm1-slides-himpunan"
question_number: 4
question_label: "Slide 14"
points: null
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-himpunan-q04.py"
source_files:
  - "md_01/slides/himpunan.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide example on Cartesian products with the answers left blank."
  - "The two side questions 'A x B = B x A?' and '|A x B x C|?' have no sets attached in the layout; the solution reads them against the sets of item 2, the only A, B, C defined on the slide."
---

## Problem

Contoh:

1. $C = \{1, 2, 3\}$, $D = \{y, z\}$

   a. $C \times D = \{(1, y), (1, z), (2, y), (2, z), (3, y), (3, z)\}$

   b. $D \times C = \ldots$

   $A \times B = B \times A$ ?

   $|A \times B \times C|$ ?

2. $A = \{0, 1\}$, $B = \{1, 2\}$, $C = \{0, 1, 2\}$

   $A \times B \times C = \ldots$

## Hint

An ordered pair keeps its order, so build $D \times C$ by pairing each element of $D$ with each element of $C$. For the triple product, count first: $|A \times B \times C| = |A| \cdot |B| \cdot |C|$, then list the triples systematically.

## Solution

**1b.** $D \times C = \boxed{\{(y, 1), (y, 2), (y, 3), (z, 1), (z, 2), (z, 3)\}}$. Part 1a confirms the pattern: $|C \times D| = |C| \cdot |D| = 3 \cdot 2 = 6$.

**$A \times B = B \times A$ ?** In general no. With the item 2 sets,
$$A \times B = \{(0, 1), (0, 2), (1, 1), (1, 2)\}, \qquad B \times A = \{(1, 0), (1, 1), (2, 0), (2, 1)\},$$
and $(0, 1) \in A \times B$ while $(0, 1) \notin B \times A$. The two products agree only in special cases, for example when $A = B$ or when one of the sets is empty.

**$|A \times B \times C|$ ?** Since $|A| = 2$, $|B| = 2$ and $|C| = 3$, the product rule computes $|A \times B \times C| = 2 \cdot 2 \cdot 3 = \boxed{12}$.

**2.** $A \times B \times C$ consists of all triples $(a, b, c)$ with $a \in \{0, 1\}$, $b \in \{1, 2\}$ and $c \in \{0, 1, 2\}$:

$$
\begin{gathered}
\{(0,1,0), (0,1,1), (0,1,2), (0,2,0), (0,2,1), (0,2,2),\\
(1,1,0), (1,1,1), (1,1,2), (1,2,0), (1,2,1), (1,2,2)\}.
\end{gathered}
$$
