---
id: "calc2-quiz-06-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 6 Kalkulus 2 (24 April 2026) - Kode A dan B"
paper_slug: "calc2-quiz-06"
question_number: 5
question_label: "B-2"
points: 30
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 6 Kode B.pdf (p. 2-3)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 6 Kode B.pdf (p. 2-3)"
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Kode A and Kode B are two versions of one quiz, filed under one paper slug with labels A-1 to B-3."
  - "Academic year and term inferred from the printed date (24 April 2026) as 2025/2026 Even."
---

## Problem

2. [30 poin] Tentukan apakah nilai limit berikut ada, jika tidak jelaskan mengapa

a. $\displaystyle\lim_{(x,y) \to (0,0)} \frac{5xy^{2}}{x^{2}+y^{2}}$

b. $\displaystyle\lim_{(x,y) \to (0,0)} \frac{2x^{2}y}{3x^{4}+y^{2}}$

## Hint

For part (a), bound the factor $\frac{y^{2}}{x^{2}+y^{2}}$ by $1$ and apply the squeeze theorem. For part (b), evaluate the limit along two different paths and compare the results.

## Solution

(a) For $(x,y) \neq (0,0)$ we have $0 \le y^{2} \le x^{2} + y^{2}$, which gives $0 \le \frac{y^{2}}{x^{2}+y^{2}} \le 1$. Multiplying by $|5x|$,

$$0 \le \left|\frac{5xy^{2}}{x^{2}+y^{2}}\right| \le 5|x|.$$

As $(x,y) \to (0,0)$, the upper bound $5|x| \to 0$, so by the squeeze theorem

$$\lim_{(x,y)\to(0,0)} \frac{5xy^{2}}{x^{2}+y^{2}} = 0.$$

The limit exists and equals $0$.

(b) Compare two paths. Along $x = 0$ with $y \neq 0$,

$$\frac{5 \cdot 0 \cdot y^{2}}{0 + y^{2}} = 0,$$

so the limit along this path is $0$. Along $y = x^{2}$ with $x \neq 0$,

$$\frac{2x^{2} \cdot x^{2}}{3x^{4} + (x^{2})^{2}} = \frac{2x^{4}}{4x^{4}} = \frac{1}{2},$$

so the limit along this path is $\frac{1}{2}$. Since the two path limits differ, $\lim_{(x,y)\to(0,0)} \frac{2x^{2}y}{3x^{4}+y^{2}}$ does not exist.

## Rubric Notes

Official solution, transcribed from the solution sheet (math in KaTeX):

a. Amati hubungan dasar antara bilangan real yang dikuadratkan. Untuk setiap $(x, y) \neq (0, 0)$, berlaku ketidaksamaan:

$$0 \le y^{2} \le x^{2} + y^{2}$$

Dengan membagi kedua ruas dengan $(x^{2} + y^{2})$ yang mana nilainya selalu positif untuk $(x, y) \neq (0, 0)$, kita peroleh:

$$0 \le \frac{y^{2}}{x^{2}+y^{2}} \le 1$$

Selanjutnya, kalikan seluruh ruas ketidaksamaan tersebut dengan nilai mutlak dari faktor yang tersisa, yaitu $|5x|$:

$$0 \le \left|\frac{5xy^{2}}{x^{2}+y^{2}}\right| \le |5x|$$

Sekarang kita evaluasi limit dari batas bawah dan batas atas ketika $(x, y) \to (0, 0)$:

Batas bawah: $\lim_{(x,y)\to(0,0)} 0 = 0$

Batas atas: $\lim_{(x,y)\to(0,0)} |5x| = 0$

Karena nilai limit batas bawah dan batas atas adalah sama (yaitu 0), maka berdasarkan Teorema Apit, disimpulkan bahwa: $\lim_{(x,y)\to(0,0)} \left|\frac{5xy^{2}}{x^{2}+y^{2}}\right| = 0$

Berdasarkan sifat limit nilai mutlak (jika $\lim_{(x,y)\to(0,0)} |f(x, y)| = 0$, maka $\lim_{(x,y)\to(0,0)} f(x, y) = 0$), kita terbukti mendapatkan: $\lim_{(x,y)\to(0,0)} \frac{5xy^{2}}{x^{2}+y^{2}} = 0$

Kesimpulan: Limit ada dan nilainya 0

b. Untuk membuktikan bahwa limit dua variabel tidak ada di suatu titik, kita harus menunjukkan bahwa pendekatan menuju titik $(0, 0)$ melalui dua kurva atau lintasan yang berbeda menghasilkan nilai limit yang berbeda.

Lintasan 1: Sepanjang sumbu-y (yaitu $x = 0$). Substitusikan $x = 0$ ke dalam fungsi:

$$L_{1} = \lim_{y\to 0} \frac{(0)^{2}y}{3(0)^{4}+y^{2}} = \lim_{y\to 0} \frac{0}{y^{2}} = 0$$

Karena $y$ mendekati 0 tetapi $y \neq 0$, pembagian ini sah dan hasilnya konstan: $L_{1} = \lim_{y\to 0} 0 = 0$

Lintasan 2: Sepanjang parabola $y = x^{2}$ (Pemilihan lintasan $y = kx^{2}$ dilakukan agar derajat penyebut dan pembilang menjadi homogen, yaitu berderajat 4). Substitusikan $y = x^{2}$ ke dalam fungsi:

$$L_{2} = \lim_{x\to 0} \frac{2x^{2}(x^{2})}{3x^{4}+(x^{2})^{2}} = \lim_{x\to 0} \frac{2x^{4}}{3x^{4}+x^{4}} = \lim_{x\to 0} \frac{2x^{4}}{4x^{4}}$$

Faktorkan dan sederhanakan $x^{4}$ (karena $x \neq 0$): $L_{2} = \lim_{x\to 0} \frac{2}{4} = \frac{1}{2}$

Karena hasil pendekatan melalui lintasan $x = 0$ menghasilkan nilai $L_{1} = 0$, sedangkan pendekatan melalui lintasan $y = x^{2}$ menghasilkan nilai $L_{2} = \frac{1}{2}$, maka $L_{1} \neq L_{2}$.

Berdasarkan definisi ketunggalan limit, karena pendekatan melalui dua lintasan yang berbeda menghasilkan nilai yang berbeda, maka $\lim_{(x,y)\to(0,0)} \frac{2x^{2}y}{3x^{4}+y^{2}}$ tidak ada.

*Pemilihan lintasan bisa beragam, tidak harus sama persis seperti solusi. Selama bisa mendapatkan nilai yang berbeda untuk membuktikan bahwa nilai limit fungsi tidak ada, tetap dianggap benar.*
