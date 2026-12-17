"""Genera backend/apps-script/SeedData.gs desde content/seed/*.json (solo contenido público)."""
import json, os, sys
sys.stdout.reconfigure(encoding="utf-8")
FILES = {"Config": "config", "Contenido": "contenido", "Paginas": "paginas", "Redirecciones": "redirects", "Empresas": "empresas", "Menu": "menu", "Propiedades": "propiedades",
         "Servicios": "servicios", "Zonas": "zonas", "FAQ": "faq", "Testimonios": "testimonios", "Noticias": "noticias", "Proyectos": "proyectos", "Checklist_Compra": "checklist", "Tars_Intenciones": "tars", "Hero": "hero", "Tema": "tema", "Redes_Destacados": "redes_destacadas"}
seed = {sheet: json.load(open(f"content/seed/{f}.json", encoding="utf-8")) for sheet, f in FILES.items()}
out = "/** GENERADO por tools/gen_apps_script_seed.py — no editar a mano. Solo contenido público. */\nvar SEED = " + json.dumps(seed, ensure_ascii=False) + ";\n"
os.makedirs("backend/apps-script", exist_ok=True)
open("backend/apps-script/SeedData.gs", "w", encoding="utf-8").write(out)
print("SeedData.gs", len(out) // 1024, "KB,", len(seed), "datasets")
