---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

(Fredholm Alternative Theorem) Let $T : V \to V$ be a linear operator on an $n$-dimensional vector space. Prove that exactly one of the following statements holds:

(i) The equation $T(\mathbf{x}) = \mathbf{b}$ has a solution for all vectors $\mathbf{b}$ in $V$.

(ii) Nullity of $T > 0$.

## Hint

Statement (i) says $T$ is onto. On a finite-dimensional space, $T$ is onto exactly when it is one-to-one, which happens exactly when the nullity is zero.

## Solution

Statement (i) means that $T$ is onto. By the rank-nullity theorem,
$$\dim V = \operatorname{rank}(T) + \operatorname{nullity}(T) = n.$$
$T$ is onto iff $\operatorname{rank}(T) = n$ iff $\operatorname{nullity}(T) = 0$. Hence (i) is equivalent to the negation of (ii), so exactly one of (i) and (ii) holds.

Explicitly, if (ii) fails, that is, $\operatorname{nullity}(T) = 0$, then $T$ is one-to-one, and on the finite-dimensional space $V$ it is also onto, so (i) holds. If (ii) holds, $T$ has a nonzero kernel, so it is not one-to-one, and therefore not onto, so (i) fails. The two statements cannot both hold.
