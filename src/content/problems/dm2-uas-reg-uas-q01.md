---
id: "dm2-uas-reg-uas-q01"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Matematika Diskret 2 (2022/2023)"
paper_slug: "dm2-uas-2022"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UAS.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE quiz attempt review (graded submission export): the page prints the official correct answer for each part, and the attempt scored 10.00/10.00 (Question 1, Correct)."
  - "Each part is a radio-button multiple choice with its own option list, so the option lists are transcribed in the Problem section and the keys in Rubric Notes. The single shared choices field cannot hold four different option sets."
  - "Academic year and term come from the course breadcrumb (REG - Genap 2022/2023). The attempt is dated 31 May 2023."
---

## Problem

Diberikan relasi-relasi berikut:

- $P = \{(x,y) \mid x \text{ memproduksi } y,\ x \text{ adalah pabrik},\ y \text{ adalah sparepart mobil}\}$
- $Q = \{(x,y) \mid x \text{ menggunakan } y,\ x \text{ adalah mobil},\ y \text{ adalah sparepart mobil}\}$
- $R = \{(x,y) \mid x \text{ memproduksi } y,\ x \text{ adalah pabrik},\ y \text{ adalah mobil}\}$
- $S = \{(x,y) \mid x \text{ mendesain } y,\ x \text{ adalah pabrik},\ y \text{ adalah mobil}\}$

Pilih operasi relasi yang sesuai untuk merepresentasikan setiap relasi berikut.

1. Pabrik $x$ mendesain mobil $y$, namun tidak memproduksinya.
   - $S \cup C(P)$
   - $S \cap C(P)$
   - $S \cup C(R)$
   - $S \cap C(R)$
   - $R \cap C(S)$

2. Mobil $x$ menggunakan sparepart yang diproduksi oleh pabrik $y$.
   - $P \circ Q^{-1}$
   - $P^{-1} \cap Q$
   - $P^{-1} \circ Q$
   - $Q \circ P^{-1}$
   - $P \cap Q^{-1}$

3. Sparepart $x$ digunakan oleh mobil yang didesain pabrik $y$.
   - $R^{-1} \cap Q^{-1}$
   - $S^{-1} \circ Q^{-1}$
   - $Q^{-1} \cup R^{-1}$
   - $S^{-1} \cap Q^{-1}$
   - $Q^{-1} \circ S^{-1}$

4. Pabrik $x$ memproduksi mobil yang menggunakan sparepart $y$ yang tidak diproduksinya.
   - $R \circ Q \circ P^{-1}$
   - $Q \circ R \circ P^{-1}$
   - $(Q \cap R) \circ C(P)$
   - $Q \cap R \cap C(P)$
   - $(Q \circ R) \cap C(P)$

## Hint

Translate each sentence into relation algebra. A composition such as $P^{-1} \circ Q$ follows a chain through an intermediate object. Intersection conjoins two conditions. $C(\cdot)$ is the complement, and $X^{-1}$ swaps the coordinates of $X$.

## Solution

Throughout, $F$ is the set of factories, $M$ is the set of cars, and $T$ is the set of car spare parts. The relations satisfy $P \subseteq F \times T$ and $Q \subseteq M \times T$, while $R$ and $S$ are subsets of $F \times M$. Also $C(X)$ denotes the complement of $X$.

**1.** The pair $(x,y)$ must satisfy $S$ (factory $x$ designs car $y$) and must not satisfy $R$ (it does not produce $y$). Hence the relation is $S \cap C(R)$.

**2.** Here $(x,y)$ pairs a car $x$ with a factory $y$, and there must be a part $z$ with $Q(x,z)$ (car $x$ uses $z$) and $P(y,z)$ (factory $y$ produces $z$). Since $P^{-1}(z,y)$ means $P(y,z)$, this is $(P^{-1} \circ Q)(x,y)$.

**3.** Here $x$ is a spare part and $y$ is a factory. There must be a car $z$ with $Q(z,x)$ (car $z$ uses part $x$) and $S(y,z)$ (factory $y$ designs car $z$). In composition form this is $(S^{-1} \circ Q^{-1})(x,y)$, because $Q^{-1}(x,z) = Q(z,x)$ and $S^{-1}(z,y) = S(y,z)$.

**4.** The pair $(x,y)$ is a factory and a spare part. There must be a car $z$ with $R(x,z)$ (factory $x$ produces car $z$) and $Q(z,y)$ (car $z$ uses part $y$), and additionally $(x,y) \notin P$ (factory $x$ does not produce part $y$). That is $(Q \circ R)(x,y)$ together with $C(P)(x,y)$, so $(Q \circ R) \cap C(P)$.

## Rubric Notes

Point weight printed in the source: Question 1, Mark 10.00 out of 10.00 (Correct). Each part prints Mark 1.00 out of 1.00.

Official correct answers (verbatim from the review):

1. $S \cap C(R)$
2. $P^{-1} \circ Q$
3. $S^{-1} \circ Q^{-1}$
4. $(Q \circ R) \cap C(P)$

Cross-checked with Python: on two-element domains for factories, cars, and spare parts, every official expression is universally equivalent to its intended relation, and every other option differs on at least one relation tuple.
