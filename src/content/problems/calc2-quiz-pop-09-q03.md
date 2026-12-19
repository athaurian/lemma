---
id: "calc2-quiz-pop-09-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 9 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-09"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-09-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 9.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Kalkulus 2, Genap 2022/2023'."
  - "The source page shows a photograph of a wooden box frame as an illustration. It carries no mathematical data, and no diagram is embedded."
---

## Problem

Untuk soal nomor 3, mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**3.** Kak Kulus akan membuat rangka balok dari bahan kayu dengan volume $V_0$ sedemikian sehingga jumlah panjang rusuk-rusuk balok itu mencapai nilai minimum. Tentukan dimensi rangka balok tersebut untuk nilai $V_0$ berikut:

**a.** $V_0 = 125\ \text{m}^{3}$

**b.** $V_0 = 216\ \text{m}^{3}$

## Hint

For a box with dimensions $x, y, z$ the volume is $xyz = V_0$ and the total edge length is $4(x+y+z)$. Minimize the latter under the volume constraint, or apply AM-GM to $x + y + z$.

## Solution

Let the box have dimensions $x, y, z > 0$. Its volume is fixed, $xyz = V_0$, and the total length of its twelve edges is

$$L = 4(x + y + z).$$

By the AM-GM inequality,

$$x + y + z \ge 3\sqrt[3]{xyz} = 3\sqrt[3]{V_0},$$

with equality if and only if $x = y = z = \sqrt[3]{V_0}$. Hence the cube $x = y = z = \sqrt[3]{V_0}$ minimizes $L = 4(x+y+z)$, with $L_{\min} = 12\sqrt[3]{V_0}$.

(Equivalently, with Lagrange multipliers on $L = 4(x+y+z)$ and $xyz = V_0$, the equations $4 = \mu yz$, $4 = \mu xz$, $4 = \mu xy$ force $x = y = z$.)

**a.** $V_0 = 125\ \text{m}^3$: the side is $\sqrt[3]{125} = 5$, giving dimensions $5\ \text{m} \times 5\ \text{m} \times 5\ \text{m}$ with total edge length $60\ \text{m}$.

**b.** $V_0 = 216\ \text{m}^3$: the side is $\sqrt[3]{216} = 6$, giving dimensions $6\ \text{m} \times 6\ \text{m} \times 6\ \text{m}$ with total edge length $72\ \text{m}$.
