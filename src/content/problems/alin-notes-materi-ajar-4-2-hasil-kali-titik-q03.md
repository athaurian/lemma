---
id: "alin-notes-materi-ajar-4-2-hasil-kali-titik-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.2 Hasil Kali Titik"
paper_slug: "alin-notes-materi-ajar-4-2-hasil-kali-titik"
question_number: 3
question_label: "Latihan 2 no. 2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$2k^2$"
  - key: "b"
    text: "$2\\sqrt{2}k^2$"
  - key: "c"
    text: "$\\sqrt{2}k^2$"
  - key: "d"
    text: "$6\\sqrt{2}k$"
  - key: "e"
    text: "$2\\sqrt{2}k$"
correct_choice: "c"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-2-hasil-kali-titik-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_2 Hasil Kali Titik.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui $\mathbf{a}$ dan panjangnya dua kali $\mathbf{b}$, panjang $\mathbf{b}$ sama dengan $k$ satuan, $\mathbf{a}$ dan $\mathbf{b}$ membentuk sudut $45$ derajat. Tentukan $\mathbf{a}\cdot\mathbf{b}$.

a. $2k^2$  c. $\sqrt{2}k^2$  e. $2\sqrt{2}k$

b. $2\sqrt{2}k^2$  d. $6\sqrt{2}k$

## Hint

Use $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\alpha$ with $|\mathbf{b}| = k$ and $|\mathbf{a}| = 2k$.

## Solution

From the statement, $|\mathbf{b}| = k$ and $|\mathbf{a}| = 2|\mathbf{b}| = 2k$, with $\alpha = 45^\circ$. Then
$$\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos 45^\circ = (2k)(k)\cdot\frac{\sqrt{2}}{2} = \sqrt{2}\,k^2.$$

**Jawaban: c.**
