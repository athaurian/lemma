---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 10
question_label: "Prosedur eliminasi Gauss-Jordan"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 41)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 42)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 48)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide p. 48 prints R1 <- R1 + (-1)R3, which would give [1 0 -2/3 -3] from its own intermediate matrix. The printed EBT is correct and needs R1 <- R1 + (-1/3)R3."
---

## Problem

Prosedur eliminasi Gauss Jordan

1. Tentukan kolom pertama dari $A$ yang memuat kolom tak nol.
2. Jika entry paling atas pada kolom ini adalah nol, lakukan tukar baris dengan baris lain yang entri pada kolom ini tidak nol.
3. Sekarang elemen pertama pada kolom adalah tidak nol. Gantikan semua entry di bawahnya dengan 0 dengan cara jumlahan baris yang memuatnya dengan kelipatan skalar baris pertama.
4. Setelah langkah 1-3 akan diperoleh matriks $A_1$.
5. Lakukan langkah 1-3 pada matriks $A_1$.
6. Ulangi cycle langkah-langkah di atas sehingga diperoleh bentuk matriks segitiga atas.
7. Ubah semua elemen utama menjadi 1 utama dengan mengalikan baris dengan konstanta tidak nol, sehingga diperoleh bentuk eb.
8. Pergunakan 1 utama untuk mengubah semua elemen tak nol pada kolom tersebut (di atasnya) menjadi 0 dengan melakukan jumlahan baris dengan kelipatan skalar baris yang memuat 1 utama. Diperoleh matriks ebt.

$$
A = \begin{pmatrix}
1 & 1 & 1 & 4 \\
4 & 1 & 2 & 4 \\
10 & 10 & 10 & 40 \\
0 & 2 & 0 & 4
\end{pmatrix}
$$

## Hint

Work column by column from the left. In each column, keep the top nonzero entry as a pivot, clear everything below it, then move to the next column of the remaining rows. Normalize the pivots only at the end.

## Solution

The first column with a nonzero entry is column 1, and its top entry is $1 \ne 0$.

$R_2 \leftarrow R_2 + (-4)R_1$ and $R_3 \leftarrow R_3 + (-10)R_1$ clear the column below that pivot:

$$
\left(\begin{array}{cccc}
1 & 1 & 1 & 4 \\
0 & -3 & -2 & -12 \\
0 & 0 & 0 & 0 \\
0 & 2 & 0 & 4
\end{array}\right) = A_1.
$$

On $A_1$ the first nonzero column is column 2, with top entry $-3 \ne 0$. Introducing a zero on row 4 with $R_4 \leftarrow 3R_4 + 2R_2$:

$$
\left(\begin{array}{cccc}
1 & 1 & 1 & 4 \\
0 & -3 & -2 & -12 \\
0 & 0 & 0 & 0 \\
0 & 0 & -4 & -12
\end{array}\right).
$$

The zero row stands above a nonzero row, so swap $R_3 \leftrightarrow R_4$ to get an upper triangular matrix:

$$
\left(\begin{array}{cccc}
1 & 1 & 1 & 4 \\
0 & -3 & -2 & -12 \\
0 & 0 & -4 & -12 \\
0 & 0 & 0 & 0
\end{array}\right).
$$

Step 7, turn the pivots into leading 1s with $R_2 \leftarrow -\tfrac{1}{3}R_2$ and $R_3 \leftarrow -\tfrac{1}{4}R_3$:

$$
\left(\begin{array}{cccc}
1 & 1 & 1 & 4 \\
0 & 1 & \tfrac{2}{3} & 4 \\
0 & 0 & 1 & 3 \\
0 & 0 & 0 & 0
\end{array}\right)
\quad\text{(bentuk eb)}.
$$

Step 8, clear above the pivots with $R_1 \leftarrow R_1 + (-1)R_2$:

$$
\left(\begin{array}{cccc}
1 & 0 & \tfrac{1}{3} & 0 \\
0 & 1 & \tfrac{2}{3} & 4 \\
0 & 0 & 1 & 3 \\
0 & 0 & 0 & 0
\end{array}\right),
$$

then $R_1 \leftarrow R_1 + (-\tfrac{1}{3})R_3$ and $R_2 \leftarrow R_2 + (-\tfrac{2}{3})R_3$:

$$
\left(\begin{array}{cccc}
1 & 0 & 0 & -1 \\
0 & 1 & 0 & 2 \\
0 & 0 & 1 & 3 \\
0 & 0 & 0 & 0
\end{array}\right)
\quad\text{(bentuk ebt)}.
$$

The last column is the constant column, so the equivalent system reads $x_1 = -1$, $x_2 = 2$, $x_3 = 3$.
