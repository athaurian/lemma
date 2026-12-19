---
id: "dm2-worksheet-npc-worksheet-relasi-1-092-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Matematika Diskret II: Worksheet Relasi 1 (Sifat-sifat Relasi dan Penutup Relasi)"
paper_slug: "dm2-worksheet-npc-worksheet-relasi-1-092"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-relasi-1-092-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/Worksheet Relasi 1 - 092.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet prints no academic year, term, or point weights. Those fields are therefore Unknown or null."
  - "The source has no answer key. All three closures were computed and checked with Python."
---

## Problem

Jika $R$ adalah relasi pada $\{1,2,3,4\}$ dimana $R = \{(1,2),(2,1),(2,3),(3,4),(4,1)\}$, tentukanlah:

a. Penutup refleksif dari $R$

b. Penutup simetri dari $R$

c. Penutup transitif dari $R$

## Hint

The reflexive closure adds every missing diagonal pair, the symmetric closure adds the reverse of every pair, and the transitive closure adds every shortcut $(a,c)$ for a chain $a \to b \to c$, repeated until nothing new appears. Draw the directed graph of $R$ for part c.

## Solution

Let $A = \{1,2,3,4\}$, let $R = \{(1,2),(2,1),(2,3),(3,4),(4,1)\}$, and let $\Delta_A = \{(1,1),(2,2),(3,3),(4,4)\}$.

a. The reflexive closure is the smallest reflexive relation containing $R$:

$$R \cup \Delta_A = \{(1,1),(1,2),(2,1),(2,2),(2,3),(3,3),(3,4),(4,1),(4,4)\}.$$

b. The symmetric closure is $R$ together with the inverse of each of its pairs:

$$R \cup R^{-1} = \{(1,2),(1,4),(2,1),(2,3),(3,2),(3,4),(4,1),(4,3)\}.$$

c. The transitive closure is the set of all pairs $(a,b)$ joined by a directed path from $a$ to $b$. The pairs $1 \to 2 \to 3 \to 4 \to 1$ form a cycle, so from any vertex you can follow the cycle and reach every other vertex in at most three steps. Every vertex also reaches itself: $1 \to 2 \to 1$, $2 \to 1 \to 2$, $3 \to 4 \to 1 \to 2 \to 3$, and $4 \to 1 \to 2 \to 3 \to 4$. Hence the transitive closure is all of $A \times A$:

$$\{(1,1),(1,2),(1,3),(1,4),(2,1),(2,2),(2,3),(2,4),(3,1),(3,2),(3,3),(3,4),(4,1),(4,2),(4,3),(4,4)\}.$$
