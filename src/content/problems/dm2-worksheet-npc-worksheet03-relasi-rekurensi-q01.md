---
id: "dm2-worksheet-npc-worksheet03-relasi-rekurensi-q01"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 03 - Matematika Diskrit 2: Teknik Berhitung Lanjut (Relasi Rekurensi)"
paper_slug: "dm2-worksheet-npc-worksheet03-relasi-rekurensi"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/Worksheet03 - Relasi Rekurensi.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet header prints 2018/2019 Term 1, which is the odd semester. The worksheet prints no point weights, so points is null."
  - "This is a definition and example task. The source has no answer key, so the solution is self-derived."
---

## Problem

Relasi rekurensi adalah…

Berikan sebuah contoh relasi rekurensi berikut solusinya!

## Hint

A recurrence relation pins down each term from earlier ones, and an initial condition starts the sequence. Pick a simple relation, then solve it in closed form.

## Solution

A recurrence relation for a sequence $a_0, a_1, a_2, \dots$ is an equation that expresses $a_n$ in terms of one or more of the earlier terms $a_0, a_1, \dots, a_{n-1}$, together with enough initial conditions to start the sequence.

Example: the relation
$$a_n = 2a_{n-1} + 1, \qquad a_0 = 0$$
defines the sequence $0, 1, 3, 7, 15, \dots$. Its solution is $a_n = 2^n - 1$, which we check by induction. For $n = 0$ we get $2^0 - 1 = 0 = a_0$. If $a_{n-1} = 2^{n-1} - 1$, then
$$a_n = 2a_{n-1} + 1 = 2(2^{n-1} - 1) + 1 = 2^n - 1.$$
The relation and the initial condition together determine the whole sequence uniquely.