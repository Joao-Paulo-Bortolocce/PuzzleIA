package unoeste.termo6.puzzleiaback;

import org.springframework.http.ResponseEntity;
import unoeste.termo6.puzzleiaback.EstruturaDados.Fila;
import unoeste.termo6.puzzleiaback.EstruturaDados.Info;

import java.io.BufferedWriter;
import java.io.Console;
import java.io.FileWriter;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;

public class PuzzleResolucao {
    private static int qtdNosVizitados;

    public static ResponseEntity<Object> embaralha(Map fonte) {
        ArrayList<Integer> initialState = (ArrayList<Integer>) fonte.get("initialState");
        initialState = embaralhaDados(initialState);
        Map<String, Object> resposta = new HashMap<>();
        resposta.put("initialState", initialState);
        return ResponseEntity.ok(resposta);

    }

    private static ArrayList<Integer> embaralhaDados(ArrayList<Integer> atual) {
        int pos, x, y, aux;
        ArrayList<Integer> nova;
        Info info = new Info();
        info.setPassados(new ArrayList<>());
        info.getPassados().add(new ArrayList<>(atual));

        pos = buscaPos(atual, 0); // Posição do zero
        int cont = 20; // Quantidade de movimentos
        Random random = new Random();

        try {
            while (cont > 0) {
                x = pos % 3;
                y = pos / 3;
                int numero = random.nextInt(4) + 1;

                if (y - 1 >= 0 && numero == 1) {
                    nova = new ArrayList<>(atual);
                    aux = nova.get(pos - 3);
                    nova.set(pos - 3, 0);
                    nova.set(pos, aux);
                    if (!member(info.getPassados(), nova)) {
                        atual = nova;
                        pos -= 3;
                        cont--;
                        info.getPassados().add(new ArrayList<>(atual));
                    }
                } else if (x + 1 < 3 && numero == 2) {
                    nova = new ArrayList<>(atual);
                    aux = nova.get(pos + 1);
                    nova.set(pos + 1, 0);
                    nova.set(pos, aux);
                    if (!member(info.getPassados(), nova)) {
                        atual = nova;
                        pos += 1;
                        cont--;
                        info.getPassados().add(new ArrayList<>(atual));
                    }
                } else if (y + 1 < 3 && numero == 3) {
                    nova = new ArrayList<>(atual);
                    aux = nova.get(pos + 3);
                    nova.set(pos + 3, 0);
                    nova.set(pos, aux);
                    if (!member(info.getPassados(), nova)) {
                        atual = nova;
                        pos += 3;
                        cont--;
                        info.getPassados().add(new ArrayList<>(atual));
                    }
                } else if (x - 1 >= 0 && numero == 4) {
                    nova = new ArrayList<>(atual);
                    aux = nova.get(pos - 1);
                    nova.set(pos - 1, 0);
                    nova.set(pos, aux);
                    if (!member(info.getPassados(), nova)) {
                        atual = nova;
                        pos -= 1;
                        cont--;
                        info.getPassados().add(new ArrayList<>(atual));
                    }
                }
            }
        } catch (Exception e) {
            throw new RuntimeException("Erro ao embaralhar dados", e);
        }

        return atual;
    }


    public static ResponseEntity<Object> RealizaBusca(Map fontes) {
        ArrayList<Integer> initialState = (ArrayList<Integer>) fontes.get("initialState");
        ArrayList<Integer> finalState = (ArrayList<Integer>) fontes.get("finalState");
        boolean heuristica = (boolean) fontes.get("heuristica");// se for true é manhattan, senão qtd de peças fora do lugar
        boolean busca = (boolean) fontes.get("busca"); // se for A* é true, senão outro
        boolean nivel = (boolean) fontes.get("nivel");// se for true é nivel 1, senão é nivel 2
        qtdNosVizitados=0;
        return realizaBusca(initialState, finalState, heuristica, busca, nivel);
    }


    private static ResponseEntity<Object> realizaBusca(ArrayList<Integer> initialState, ArrayList<Integer> finalState, boolean modoHeuristica, boolean modoBusca, boolean modoNivel) {
        long inicio = System.currentTimeMillis();
        Fila fila = new Fila();
        int heuristica = calcHeuristica(initialState, finalState, modoHeuristica);
        int custo = 0;
        boolean flag = true;
        ArrayList<Integer> atual;
        ArrayList<ArrayList<Integer>> passados = new ArrayList<>();
        passados.add(initialState);
        fila.enqueue(heuristica, custo, passados, modoBusca);
        Info info = new Info();

        while (!fila.isEmpty() && flag) {
            info = fila.dequeue();
            atual = info.getPassados().getLast();
            qtdNosVizitados++;

            if (calcHeuristica(atual, finalState, false) == 0)
                flag = false;
            else
                possiveisCaminhos(info, fila, finalState, modoHeuristica, modoBusca, modoNivel);

        }   

        long fim = System.currentTimeMillis(); // fim da medição
        long tempoExecucao = fim - inicio;
        Map<String, Object> resposta = new HashMap<>();
        resposta.put("caminho", info.getPassados());
        resposta.put("custo", info.getCusto());
        resposta.put("tempo",tempoExecucao);
        resposta.put("qtdNosVizitados",qtdNosVizitados);
        if (!flag)
            return ResponseEntity.ok(resposta);
        return ResponseEntity.badRequest().body("Erro ao realizar a busca");
    }



    private static void possiveisCaminhos(Info info, Fila fila, ArrayList<Integer> finalState, boolean modoHeuristica, boolean modoBusca, boolean modoNivel) {
        int pos, x, y, aux;
        ArrayList<Integer> nova, atual = info.getPassados().getLast();
        pos = buscaPos(atual, 0);
        x = pos % 3;
        y = pos / 3;
        Fila filhos;
        int valorHeuristica = 0;
        if (y - 1 >= 0) {
            nova = (ArrayList<Integer>) atual.clone();
            aux = nova.get(pos - 3);
            nova.set(pos - 3, 0);
            nova.set(pos, aux);
            if (!member(info.getPassados(), nova)) {
                filhos = new Fila();
                info.getPassados().add(nova);
                info.setCusto(info.getCusto() + 1);
                if (!modoNivel) {
                    possiveisCaminhos(info, filhos, finalState, modoHeuristica, modoBusca, true);
                    if (filhos.isEmpty())
                        valorHeuristica = 999999999;
                    else
                        valorHeuristica = filhos.dequeue().getHeuristica();
                } else
                    valorHeuristica = calcHeuristica(nova, finalState, modoHeuristica);

                fila.enqueue(valorHeuristica, info.getCusto(), (ArrayList<ArrayList<Integer>>) info.getPassados().clone(), modoBusca);
                info.setCusto(info.getCusto() - 1);
                info.getPassados().removeLast();
            }
        }
        if (x + 1 < 3) {
            nova = (ArrayList<Integer>) atual.clone();
            aux = nova.get(pos + 1);
            nova.set(pos + 1, 0);
            nova.set(pos, aux);
            if (!member(info.getPassados(), nova)) {
                filhos = new Fila();
                info.getPassados().add(nova);
                info.setCusto(info.getCusto() + 1);
                if (!modoNivel) {
                    possiveisCaminhos(info, filhos, finalState, modoHeuristica, modoBusca, true);
                    if (filhos.isEmpty())
                        valorHeuristica = 999999999;
                    else
                        valorHeuristica = filhos.dequeue().getHeuristica();
                } else
                    valorHeuristica = calcHeuristica(nova, finalState, modoHeuristica);

                fila.enqueue(valorHeuristica, info.getCusto(), (ArrayList<ArrayList<Integer>>) info.getPassados().clone(), modoBusca);
                info.setCusto(info.getCusto() - 1);
                info.getPassados().removeLast();
            }
        }
        if (y + 1 < 3) {
            nova = (ArrayList<Integer>) atual.clone();
            aux = nova.get(pos + 3);
            nova.set(pos + 3, 0);
            nova.set(pos, aux);
            if (!member(info.getPassados(), nova)) {
                filhos = new Fila();
                info.getPassados().add(nova);
                info.setCusto(info.getCusto() + 1);
                if (!modoNivel) {
                    possiveisCaminhos(info, filhos, finalState, modoHeuristica, modoBusca, true);
                    if (filhos.isEmpty())
                        valorHeuristica = 999999999;
                    else
                        valorHeuristica = filhos.dequeue().getHeuristica();
                } else
                    valorHeuristica = calcHeuristica(nova, finalState, modoHeuristica);

                fila.enqueue(valorHeuristica, info.getCusto(), (ArrayList<ArrayList<Integer>>) info.getPassados().clone(), modoBusca);
                info.setCusto(info.getCusto() - 1);
                info.getPassados().removeLast();
            }
        }
        if (x - 1 >= 0) {
            nova = (ArrayList<Integer>) atual.clone();
            aux = nova.get(pos - 1);
            nova.set(pos - 1, 0);
            nova.set(pos, aux);
            if (!member(info.getPassados(), nova)) {
                filhos = new Fila();
                info.getPassados().add(nova);
                info.setCusto(info.getCusto() + 1);
                if (!modoNivel) {
                    possiveisCaminhos(info, filhos, finalState, modoHeuristica, modoBusca, true);
                    if (filhos.isEmpty())
                        valorHeuristica = 999999999;
                    else
                        valorHeuristica = filhos.dequeue().getHeuristica();
                } else
                    valorHeuristica = calcHeuristica(nova, finalState, modoHeuristica);

                fila.enqueue(valorHeuristica, info.getCusto(), (ArrayList<ArrayList<Integer>>) info.getPassados().clone(), modoBusca);
                info.setCusto(info.getCusto() - 1);
                info.getPassados().removeLast();
            }
        }
    }

    private static boolean member(ArrayList<ArrayList<Integer>> passados, ArrayList<Integer> nova) {
        int pos;
        for (pos = passados.size() - 1; pos >= 0 && calcHeuristica(passados.get(pos), nova, false) > 0; pos--) ;
        return pos >= 0;
    }

    private static int calcHeuristica(ArrayList<Integer> initialState, ArrayList<Integer> finalState, boolean modoHeuristica) {
        int soma = 0, pos;
        if (modoHeuristica) {// distancia manhattan
            for (int i = 0; i < initialState.size(); i++) {
                if (initialState.get(i) > 0) {
                    pos = buscaPos(finalState, initialState.get(i));
                    soma += Math.abs(pos % 3 - i % 3) + Math.abs(pos / 3 - i / 3);
                }
            }
        } else { // Quantidade de numeros fora do lugar
            for (int i = 0; i < initialState.size(); i++) {
                if (initialState.get(i) != finalState.get(i) && initialState.get(i) > 0)
                    soma++;
            }
        }
        return soma;
    }

    private static int buscaPos(ArrayList<Integer> lista, int num) {
        int i;
        for (i = 0; i < lista.size() && num != lista.get(i); i++) ;
        return i;
    }
}
