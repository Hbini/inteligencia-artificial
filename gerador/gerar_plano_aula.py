"""Gera o plano de aula no modelo FAM (Modelo 2013) a partir de um JSON.

Uso: python3 gerar_plano_aula.py modelo.docx dados.json saida.docx

dados.json: {"aula": "1", "data": "...", "tema": "...", "tipo": "...", "docente": "...",
             "objetivos": [...], "conteudo": [...], "metodologia": [...],
             "aps": [...] ou "Não Aplicável - N.A.", "referencias": [...], "situacao": "Ativo"}
"""
import copy
import json
import sys

from docx import Document


def set_text(par, text):
    runs = par.runs
    runs[0].text = text
    for r in runs[1:]:
        r._r.getparent().remove(r._r)


def set_cell(cell, text):
    set_text(cell.paragraphs[0], text)


def main(model, data_path, out):
    d = Document(model)
    data = json.load(open(data_path, encoding="utf-8"))
    pars = d.paragraphs
    heads = {p.text.strip(): i for i, p in enumerate(pars)}
    order = ["Objetivos", "Conteúdo", "Metodologia de ensino", "Atividades práticas supervisionadas", "Referência", "Situação"]
    idx = [heads[h] for h in order]
    bullet_tpl = copy.deepcopy(pars[idx[0] + 1]._p)   # parágrafo com marcador
    plain_tpl = copy.deepcopy(pars[idx[3] + 1]._p)    # parágrafo simples (APS)

    # tabela de identificação
    t = d.tables[0]
    set_cell(t.rows[0].cells[1], str(data["aula"]))
    set_cell(t.rows[0].cells[3], data["data"])
    set_cell(t.rows[1].cells[1], data["tema"])
    set_cell(t.rows[2].cells[1], data["tipo"])
    set_cell(t.rows[3].cells[1], data.get("docente", "Prof. Esp. Hernane Bini"))

    sections = [
        ("Objetivos", data["objetivos"]),
        ("Conteúdo", data["conteudo"]),
        ("Metodologia de ensino", data["metodologia"]),
        ("Atividades práticas supervisionadas", data["aps"]),
        ("Referência", data["referencias"]),
        ("Situação", data.get("situacao", "Ativo")),
    ]
    # remover o corpo antigo de cada seção (do fim para o início)
    for k in range(len(order) - 1, -1, -1):
        start = idx[k] + 1
        end = idx[k + 1] if k + 1 < len(order) else len(pars)
        for p in pars[start:end]:
            p._p.getparent().remove(p._p)
    # inserir o novo conteúdo após cada título
    for title, content in sections:
        head = next(p for p in d.paragraphs if p.text.strip() == title)
        anchor = head._p
        items = content if isinstance(content, list) else [content]
        tpl = bullet_tpl if isinstance(content, list) else plain_tpl
        for text in items:
            new = copy.deepcopy(tpl)
            anchor.addnext(new)
            anchor = new
            from docx.text.paragraph import Paragraph
            set_text(Paragraph(new, head._parent), text)
    d.core_properties.title = "Plano de Aula " + str(data["aula"]) + ": " + data["tema"]
    d.save(out)
    print("ok", out)


if __name__ == "__main__":
    main(*sys.argv[1:4])
