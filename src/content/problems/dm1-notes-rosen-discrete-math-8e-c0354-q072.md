---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q072"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 72
question_label: "72*"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that it is possible to arrange the numbers $1, 2, \ldots, n$ in a row so that the average of any two of these numbers never appears between them. [Hint: Show that it suffices to prove this fact when $n$ is a power of 2. Then use mathematical induction to prove the result when $n$ is a power of 2.]

## Hint

If $A_n$ works for $n$, show $A_{2n} = (2a-1 : a \in A_n)$ followed by $(2a : a \in A_n)$ works: averages of two same-parity numbers reduce to the property of $A_n$, and averages of mixed parity are not integers. Then delete the entries above $n$ from a working arrangement for a larger power of 2.

## Solution

**Reduction to powers of 2.** Suppose an arrangement of $1, \ldots, 2^r$ has the property and $n \le 2^r$. Delete every entry greater than $n$. For $x, y \le n$ with $z = (x+y)/2 \le n$ an integer, $z$ was not between $x$ and $y$ before deletion, and deletion preserves relative order, so $z$ is still not between them. Hence it suffices to prove the statement for $n = 2^r$.

**Claim.** If $A = (a_1, \ldots, a_n)$ has the property, then $B = (2a_1-1, \ldots, 2a_n-1, 2a_1, \ldots, 2a_n)$ has the property for $2n$.

Take two entries of $B$. If one is odd and one even, their average is not an integer, so it is not an entry. If both are odd, say $2a-1$ and $2b-1$ with $a \neq b$, their average is $a+b-1$. If $a+b$ is odd this average is even, hence lies in the second half of $B$, while both entries lie in the first half, so it is not between them. If $a+b$ is even, then $c = (a+b)/2$ is an integer and $a+b-1 = 2c-1$, so the average sits at $c$'s position among the odd entries. Since $c$ is not between $a$ and $b$ in $A$, the average is not between the two entries. The case of two even entries, $2a$ and $2b$, is identical: their average is $a+b$, which is odd when $a+b$ is odd (first half, not between) and equals $2c$ with $c = (a+b)/2$ otherwise, and $c$ is not between $a$ and $b$ in $A$.

**Conclusion.** $A_1 = (1)$ works, so by induction $A_{2^r}$ works for every $r$, and the reduction handles every $n$.
