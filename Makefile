.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara566 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara566 demo

grafico:
	./bin/ara566 grafico > assets/grafico.svg

serve:
	./bin/ara566 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara566 grafico > /tmp/ara566-grafico-check.svg
	diff assets/grafico.svg /tmp/ara566-grafico-check.svg
	./bin/ara566 demo > /dev/null
	./bin/ara566 analisar exemplo/documentos.json > /dev/null

clean:
	rm -rf node_modules dist
