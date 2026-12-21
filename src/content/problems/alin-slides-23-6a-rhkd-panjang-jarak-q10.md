---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 10
question_label: "Contoh 10"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-23-6a-rhkd-panjang-jarak-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 53)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide does not say which inner product on P2 to use. The solution uses the standard coefficient dot product and lists the values under the other inner products of the deck for comparison."
  - "Lecture slide worked example from the RHKD Panjang Jarak deck. The slide prints the task but not the answer."
  - "Academic year and term are not printed on the slides."
---

## Problem

Jarak antara dua vektor

Definisi 6.5.: Jarak antara dua vektor

Jarak antara $\mathbf{u}$ dan $\mathbf{v}$ vektor-vektor di ruang hasil kali dalam $V$ adalah
$$d(\mathbf{u}, \mathbf{v}) = \lVert \mathbf{u} - \mathbf{v} \rVert$$

Contoh 10 : jarak antara $1 + x^2$ dan $2x$ adalah ...

## Hint

Write both polynomials as coefficient vectors, subtract them, and take the norm induced by the inner product in use.

## Solution

Use the standard coefficient inner product on $P^2$, $\langle \mathbf{p}, \mathbf{q} \rangle = p_0q_0 + p_1q_1 + p_2q_2$. Then $1 + x^2$ has coefficient vector $(1, 0, 1)$ and $2x$ has $(0, 2, 0)$, so their difference is $(1, -2, 1)$. Therefore
$$d(1 + x^2, 2x) = \lVert (1, -2, 1) \rVert = \sqrt{1^2 + (-2)^2 + 1^2} = \sqrt{6}.$$

The slide does not specify the inner product, and the value changes with it. With the weighted inner product of the preceding slide, $\langle \mathbf{p}, \mathbf{q} \rangle = 2p_0q_0 + p_1q_1 + 3p_2q_2$, the distance is $\sqrt{2 + 4 + 3} = 3$. With weights $4$, $2$, $7$ it is $\sqrt{19}$, and with the integral inner product $\langle \mathbf{p}, \mathbf{q} \rangle = \int_{-1}^{1} p(x)q(x)\,dx$ it is $\sqrt{32/5} = 4\sqrt{10}/5$.
