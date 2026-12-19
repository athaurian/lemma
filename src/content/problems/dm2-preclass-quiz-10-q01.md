---
id: "dm2-preclass-quiz-10-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-10"
question_number: 1
question_label: "1"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1a"
    text: "Representasi graf tidak mengandung sisi paralel (multigraf)"
  - key: "1b"
    text: "Representasi graf berupa graf berarah"
  - key: "1c"
    text: "Representasi graf mengandung loop"
  - key: "2a"
    text: "Representasi graf berupa graf berarah"
  - key: "2b"
    text: "Representasi graf mengandung sisi paralel (multigraf)"
  - key: "2c"
    text: "Representasi graf tidak mengandung loop"
  - key: "3a"
    text: "Representasi graf mengandung sisi paralel (multigraf)"
  - key: "3b"
    text: "Representasi graf mengandung loop"
  - key: "3c"
    text: "Representasi graf berupa graf tidak berarah"
correct_choice:
  - "1a"
  - "1b"
  - "2a"
  - "2b"
  - "3c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 10_ Attempt review.pdf (pp. 2-3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (15.00/15.00, overall grade 99.33/100.00). Each case prints Mark 1.00 out of 1.00."
  - "Checkbox selection per case. The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Graf dapat digunakan untuk merepresentasikan berbagai permasalahan di dunia nyata. Untuk setiap kasus berikut, pilih semua pernyataan yang benar mengenai sifat-sifat graf yang merepresentasikan pemodelan kasus tersebut.

**Kasus-1: Mekanisme follower di Instagram**

Dalam kasus ini, vertex merepresentasikan akun pengguna Instagram, sedangkan edge merepresentasikan hubungan follow.

1a. Representasi graf tidak mengandung sisi paralel (multigraf)
1b. Representasi graf berupa graf berarah
1c. Representasi graf mengandung loop

**Kasus-2: Jalur penerbangan antar negara**

Dalam kasus ini, vertex merepresentasikan negara, sedangkan edge merepresentasikan penerbangan. Informasi penerbangan meliputi bandara asal dan bandara tujuan. Satu negara mungkin saja memiliki lebih dari satu bandara. Penerbangan antar bandara dalam satu negara juga mungkin terjadi.

2a. Representasi graf berupa graf berarah
2b. Representasi graf mengandung sisi paralel (multigraf)
2c. Representasi graf tidak mengandung loop

**Kasus-3: Hubungan perbatasan langsung antar provinsi di Indonesia**

Dalam kasus ini, vertex merepresentasikan provinsi, sedangkan edge merepresentasikan apakah dua provinsi berbeda berbatasan darat langsung atau tidak. Berbatasan darat langsung artinya kedua provinsi tidak dipisahkan oleh perairan tertentu atau provinsi lain.

3a. Representasi graf mengandung sisi paralel (multigraf)
3b. Representasi graf mengandung loop
3c. Representasi graf berupa graf tidak berarah

## Hint

For each model ask three things: is the relation symmetric (direction), can two different edges join the same pair of vertices (parallel edges), and can an edge start and end at the same vertex (loops).

## Solution

**Kasus-1.** Following is not mutual: $a$ following $b$ does not make $b$ follow $a$. The asymmetry makes the representation a directed graph. Between one pair of accounts at most a single follow edge exists, which rules out parallel edges. An account cannot follow itself in this model, which rules out loops. Correct statements: 1a and 1b.

**Kasus-2.** A flight goes from an origin airport to a destination airport, which makes the representation a directed graph. One country can contain more than one airport, and more than one flight can connect the same pair of countries, which produces parallel edges. A domestic flight departs and arrives in the same country, a loop at that country. Correct statements: 2a and 2b.

**Kasus-3.** Two provinces share a land border in both directions or not at all. The relation is symmetric, which makes the representation an undirected graph. For a pair of provinces the border exists or does not, which rules out parallel edges, and a province does not border itself, which rules out loops. Correct statement: 3c.

## Rubric Notes

Point weight printed in the source: Question 1, Mark 15.00 out of 15.00 (Correct). Each case prints Mark 1.00 out of 1.00.

Official correct answers (verbatim from the review):

- Kasus-1: Representasi graf berupa graf berarah, Representasi graf tidak mengandung sisi paralel (multigraf)
- Kasus-2: Representasi graf berupa graf berarah, Representasi graf mengandung sisi paralel (multigraf)
- Kasus-3: Representasi graf berupa graf tidak berarah

All three models were re-checked against the definitions of directed graph, multigraph and loop.
