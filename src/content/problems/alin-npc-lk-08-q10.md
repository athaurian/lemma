---
id: "alin-npc-lk-08-q10"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 12)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 12)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
  - "Part a prints T_1 : V -> W where the second map must be T_2 : V -> W, as the composition T_2 o T_1 requires."
---

## Problem

Komposisi transformasi linear

a. Jika $T_1 : U \to V$ dan $T_1 : V \to W$ adalah transformasi linear, $\mathbf{x}$ adalah vektor di $U$, maka komposisi $T_2$ dengan $T_1$ adalah ...

b. Komposisi transformasi linear adalah transformasi linear. Misalkan $\mathbf{x}, \mathbf{y}$ adalah sembarang vektor di domain $T_1$ dan $k \in \mathbb{R}$

- $(T_2 \circ T_1)(\mathbf{x} + \mathbf{y}) = (T_2 \circ T_1)(\mathbf{x}) + (T_2 \circ T_1)(\mathbf{y})$
- $(T_2 \circ T_1)(k\mathbf{x}) = k(T_2 \circ T_1)(\mathbf{x})$

c. Diketahui $T_1(a,b) = (2a,b)$ dan $T_2(a,b) = (b,a)$. Tentukan $T_2(T_1(2,5))$ dan $T_1(T_2(2,5))$.

d. Diberikan transformasi linear $T_1$ dan $T_2$, apakah $T_1 \circ T_2$ selalu bisa terbentuk?

## Hint

Composition applies the right transformation first: $(T_2 \circ T_1)(\mathbf{x}) = T_2(T_1(\mathbf{x}))$. It is defined only when the codomain of $T_1$ matches the domain of $T_2$.

## Solution

a. $(T_2 \circ T_1)(\mathbf{x}) = T_2(T_1(\mathbf{x}))$. Note the first map must be $T_1 : U \to V$, since the printed line repeats $T_1 : V \to W$.

b. For all $\mathbf{x}, \mathbf{y}$ and $k$,

$$(T_2 \circ T_1)(\mathbf{x} + \mathbf{y}) = T_2(T_1(\mathbf{x} + \mathbf{y})) = T_2(T_1(\mathbf{x}) + T_1(\mathbf{y})) = T_2(T_1(\mathbf{x})) + T_2(T_1(\mathbf{y})) = (T_2 \circ T_1)(\mathbf{x}) + (T_2 \circ T_1)(\mathbf{y}),$$

$$(T_2 \circ T_1)(k\mathbf{x}) = T_2(T_1(k\mathbf{x})) = T_2(kT_1(\mathbf{x})) = kT_2(T_1(\mathbf{x})) = k(T_2 \circ T_1)(\mathbf{x}),$$

using the linearity of $T_1$ and then of $T_2$. Hence $T_2 \circ T_1$ is linear.

c. $T_1(2,5) = (4,5)$, so $T_2(T_1(2,5)) = T_2(4,5) = (5,4)$. Also $T_2(2,5) = (5,2)$, so $T_1(T_2(2,5)) = T_1(5,2) = (10,2)$.

d. No. Suppose $T_1 : A \to B$ and $T_2 : B \to C$. Then $T_2 \circ T_1$ is defined, but $T_1 \circ T_2$ is not, because $T_2(\mathbf{x}) \in C$ while $T_1$ only accepts vectors in $A$.

## Rubric Notes

Official answer key (Pembahasan LK 8, p. 12), verbatim:

> a. Jika $T_1 : U \to V$ dan $T_1 : V \to W$ adalah transformasi linear, $\mathbf{x}$ adalah vektor di $U$, maka komposisi $T_2$ dengan $T_1$ adalah $(T_2 \circ T_1)(\mathbf{x}) = T_2(T_1(\mathbf{x}))$
>
> b. Komposisi transformasi linear adalah transformasi linear. [...]
>
> $(T_2 \circ T_1)(\mathbf{x} + \mathbf{y}) = T_2(T_1(\mathbf{x} + \mathbf{y})) = T_2(T_1(\mathbf{x}) + T_1(\mathbf{y})) = T_2(T_1(\mathbf{x})) + T_2(T_1(\mathbf{y})) = (T_2 \circ T_1)(\mathbf{x}) + (T_2 \circ T_1)(\mathbf{y})$
>
> $(T_2 \circ T_1)(k\mathbf{x}) = T_2(T_1(k\mathbf{x})) = T_2(kT_1(\mathbf{x})) = kT_2(T_1(\mathbf{x})) = k(T_2 \circ T_1)(\mathbf{x})$
>
> c. Diketahui $T_1(a,b) = (2a,b)$ dan $T_2(a,b) = (b,a)$
>
> $$T_2(T_1(2,5)) = T_2(4,5) = (5,4)$$
>
> $$T_1(T_2(2,5)) = T_1(5,2) = (10,2)$$
>
> d. Diberikan transformasi linear $T_1$ dan $T_2$, apakah $T_1 \circ T_2$ selalu bisa terbentuk?
>
> Jawaban
>
> Tidak. Misalkan $T_1 : A \to B$ dan $T_2 : B \to C$. $T_1 \circ T_2$ tidak terdefinisi karena domain dari $T_1$ adalah $A$ sedangkan $T_2(\mathbf{x})$ adalah vektor di $C$.
