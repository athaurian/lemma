---
id: "alin-uas-laras-rangkuman-uts-dan-uas-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Rangkuman UTS dan UAS Aljabar Linear"
paper_slug: "alin-uas-laras-rangkuman-uts-dan-uas"
question_number: 2
question_label: "Ex. ①"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-laras-rangkuman-uts-dan-uas-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/[Laras] Rangkuman UTS dan UAS.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten summary notes by Tengku Laras Mahalayati (NPM 2206081641); no academic year, term, or point weights are printed, so those fields are Unknown or null."
  - "The source is a worked example that computes Span(H5) and labels the set 'bebas linier'. The task wording ('Tentukan ...') is inferred from that computation; the given vectors and the conclusion are verbatim."
---

## Problem

Ex. ① $H_5 = \{(1,1,0), (0,5,0), (0,0,6)\}$

Tentukan $\operatorname{Span}(H_5)$ dan tentukan apakah $H_5$ bebas linier atau bergantung linier.

## Hint

Expand $a(1,1,0) + b(0,5,0) + c(0,0,6)$ componentwise, solve for $a,b,c$ in terms of an arbitrary $(x,y,z)$, then test whether a zero combination forces $a = b = c = 0$.

## Solution

A general linear combination of the three vectors is
$$a(1,1,0) + b(0,5,0) + c(0,0,6) = (a,\ a + 5b,\ 6c).$$

**Span.** As $a,b,c$ range over $\mathbb{R}$, the vector $(a, a+5b, 6c)$ runs over all of $\mathbb{R}^3$: given any $(x,y,z)$, take $a = x$, $b = (y-x)/5$ and $c = z/6$. Hence
$$\operatorname{Span}(H_5) = \{(a, a+5b, 6c) \mid a,b,c \in \mathbb{R}\} = \{(a,d,e) \mid a,d,e \in \mathbb{R}\} = \mathbb{R}^3.$$

**Linear independence.** If $a(1,1,0) + b(0,5,0) + c(0,0,6) = (0,0,0)$, then $a = 0$, then $a + 5b = 0$ gives $b = 0$, and $6c = 0$ gives $c = 0$. Only the trivial combination is zero, so $H_5$ is linearly independent (*bebas linier*), as the source concludes. Equivalently, the matrix with these vectors as columns has determinant $1 \cdot 5 \cdot 6 = 30 \neq 0$.
