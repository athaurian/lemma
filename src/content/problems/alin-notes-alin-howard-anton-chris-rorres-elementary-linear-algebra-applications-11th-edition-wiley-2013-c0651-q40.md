---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files: []
---

## Problem

(a) Let $P$ and $C$ be the matrices in Theorem 10.14.5. Show that $P=C(A^{-1})^{T}$.

(b) To prove Theorem 10.14.5, let $E_1,E_2,\ldots,E_n$ be the elementary matrices that correspond to the row operations that reduce $C$ to $I$, so
$$E_n \cdots E_2E_1C=I.$$
Show that
$$E_n \cdots E_2E_1P=(A^{-1})^{T}$$
from which it follows that the same sequence of row operations that reduces $C$ to $I$ converts $P$ to $(A^{-1})^{T}$.

## Hint

The rows of $P$ are $p_i^{T}$ and the rows of $C$ are $c_i^{T}$, with $c_i=Ap_i$. Take transposes and solve for $P$. For (b), solve the first equation for $C$ and substitute.

## Solution

(a) The rows of $P$ are $p_1^{T},\ldots,p_n^{T}$ and the rows of $C$ are $c_1^{T},\ldots,c_n^{T}$, where $c_i=Ap_i$. Transposing, $c_i^{T}=p_i^{T}A^{T}$, so $C=PA^{T}$ and therefore
$$P=C(A^{T})^{-1}=C(A^{-1})^{T}.$$

(b) From $E_n \cdots E_2E_1C=I$ we get $C=(E_n \cdots E_2E_1)^{-1}=E_1^{-1}E_2^{-1}\cdots E_n^{-1}$. Substituting into (a),
$$P=E_1^{-1}E_2^{-1}\cdots E_n^{-1}(A^{-1})^{T},$$
and multiplying on the left by $E_n \cdots E_2E_1$ gives
$$E_n \cdots E_2E_1P=(A^{-1})^{T}.$$
Since $E_n \cdots E_2E_1$ is the product of the elementary matrices of the row operations that reduce $C$ to $I$, applying those same operations to $P$ yields $(A^{-1})^{T}$.
