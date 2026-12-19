---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 9
question_label: "8"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-number-theory-2025-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 5)"
rubric_files: []
references:
  - kind: problem
    label: "Problem 7"
    id: dm2-worksheet-npc-worksheet-number-theory-2025-q08
has_diagram: false
has_illegible: false
audit_notes:
  - "The exercise refers to the RSA encryption row as problem no. 7, which is q08 in this unit."
  - "The row's example decrypts with d = 937, the inverse of 13 modulo 2436. Here d is the inverse of 7 modulo 120."
---

## Problem

Decrypt your result from problem no. 7 (CARS encrypted ciphertext).

## Hint

Find $d$ with $ed \equiv 1 \pmod{(p-1)(q-1)}$, then compute $M = C^{d} \bmod n$ for each ciphertext block from problem 7.

## Solution

The modulus is $n = 143$ and $\phi(n) = 120$. The private exponent is the inverse of $e = 7$ modulo $120$: since $7 \cdot 103 = 721 = 6 \cdot 120 + 1$, $d = 103$.

From problem 7 the ciphertext blocks are $128$, $000$, $030$ and $138$. For each block compute $M = C^{103} \bmod 143$:

- $128^{103} \bmod 143 = 2$, which is $02$, letter C
- $000^{103} \bmod 143 = 0$, which is $00$, letter A
- $30^{103} \bmod 143 = 17$, letter R
- $138^{103} \bmod 143 = 18$, letter S

The plaintext is CARS. Re-encrypting each block with exponent $7$ returns $128$, $0$, $30$ and $138$, which confirms the decryption.
