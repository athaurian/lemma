---
id: "dm2-quiz-03-q05"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Matematika Diskret 2 - Relations"
paper_slug: "dm2-quiz-03"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (p. 5)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The statement is recovered from the solution sheet (p. 5)."
  - "The paper prints only the date (Rabu, 3 Mei 2023); academic year and term are inferred from it as 2022/2023 Even."
  - "The rubric answer omits (4,2), which transitivity forces since (4,1) and (1,2) are in the relation. See the Verification Note."
  - "The rubric prints a misplaced brace in {(1,1}), (2,2), (4,4)}; it is kept verbatim."
---

## Problem

5. Tentukan relasi terkecil pada himpunan $A=\{1,2,3,4\}$ yang mengandung relasi $\{(1,2),(1,4),(3,3),(4,1)\}$ dan memiliki sifat refleksif serta transitif sekaligus.

## Hint

First add the missing pairs $(1,1)$, $(2,2)$, $(4,4)$ for reflexivity, then close under transitivity and repeat until no new pair appears.

## Solution

Let $B = \{(1,2),(1,4),(3,3),(4,1)\}$. Any relation containing $B$ that is reflexive must also contain $(1,1)$, $(2,2)$ and $(4,4)$. Any transitive relation containing $B$ must contain $(4,2)$ because $(4,1) \in B$ and $(1,2) \in B$, and it must contain $(1,1)$ because $(1,4) \in B$ and $(4,1) \in B$.

So every candidate contains

$$T = \{(1,1),(1,2),(1,4),(2,2),(3,3),(4,1),(4,2),(4,4)\}.$$

Checking that $T$ itself is transitive: the nontrivial chains are $4 \to 1 \to 2$ giving $(4,2)$, $4 \to 1 \to 4$ giving $(4,4)$, $1 \to 4 \to 1$ giving $(1,1)$, and $1 \to 4 \to 2$ giving $(1,2)$. All of these are in $T$, so $T$ is reflexive and transitive, and since every candidate contains $T$ it is the smallest such relation:

$$T = \{(1,1),(1,2),(1,4),(2,2),(3,3),(4,1),(4,2),(4,4)\}.$$

## Rubric Notes

Official solution, p. 5, verbatim (math in KaTeX, bullet markers normalized to list items):

**Cek sifat refleksif.** Pada relasi $\{(1,2),(1,4),(3,3),(4,1)\}$ belum transitif karena belum mengandung $\{(1,1\}), (2,2), (4,4)\}$. Maka tambahkan ketiga anggota himpunan tersebut ke relasi menjadi: $\{(1,1), (1,2), (1,4), (2,2), (3,3), (4,1), (4,4)\}$
**Cek sifat transitif.** Pada relasi $\{(1,1), (1,2), (1,4), (2,2), (3,3), (4,1), (4,4)\}$ sudah terbukti kalau tiap anggotanya bersifat transitif satu sama lain.

Sehingga relasi terkecilnya adalah $\{(1,1), (1,2), (1,4), (2,2), (3,3), (4,1), (4,4)\}$.

[Verification Note: The printed relation is not transitive: $(4,1)$ and $(1,2)$ force $(4,2)$. The smallest reflexive and transitive relation is $\{(1,1),(1,2),(1,4),(2,2),(3,3),(4,1),(4,2),(4,4)\}$ (checked with Python).]