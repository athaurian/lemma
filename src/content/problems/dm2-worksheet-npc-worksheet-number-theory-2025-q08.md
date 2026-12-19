---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 8
question_label: "7"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-number-theory-2025-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The exercise gives n = 143, smaller than a 4-digit letter block, so each letter is encrypted as its own block. The row's example can use 4-digit blocks because its n = 2537."
  - "The ciphertext blocks are padded to three digits, the width of n, so they can be concatenated and split again for decryption."
---

## Problem

Encrypt CARS with $p = 11$, $q = 13$, $e = 7$.

## Hint

Compute $n = pq$ and convert each letter to its two-digit value, with $A = 00$ up to $Z = 25$. A block must be smaller than $n$ before you exponentiate it.

## Solution

The modulus is $n = pq = 11 \cdot 13 = 143$ and $\phi(n) = (p-1)(q-1) = 10 \cdot 12 = 120$. Since $\gcd(e, \phi(n)) = \gcd(7,120) = 1$, the exponent $e = 7$ is valid.

With $A = 00, B = 01, \dots, Z = 25$: $C = 02$, $A = 00$, $R = 17$, $S = 18$.

Each plaintext block must be smaller than $n = 143$. The STOP example groups 4 digits because its modulus $n = 2537$ has 4 digits. Here $n$ has 3 digits, so a 4-digit block such as $1718$ would exceed $n$ and could not be decrypted. Encrypt one letter per block, computing $C = M^{7} \bmod 143$:

- $C = 02$: $2^{7} = 128 \equiv 128$.
- $A = 00$: $0^{7} = 0$.
- $R = 17$: $17^{2} \equiv 3$ and $17^{4} \equiv 9$, so $17^{7} \equiv 9 \cdot 3 \cdot 17 = 459 \equiv 30$.
- $S = 18$: $18^{2} \equiv 38$ and $18^{4} \equiv 38^{2} = 1444 \equiv 14$, so $18^{7} \equiv 14 \cdot 38 \cdot 18 = 9576 \equiv 138$.

Written as 3-digit blocks, the ciphertext is $128$ $000$ $030$ $138$.
