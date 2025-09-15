package unoeste.termo6.puzzleiaback;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.Map;

@CrossOrigin
@RestController
@RequestMapping("puzzle")
public class PuzzleRestController {

    @PostMapping
    public ResponseEntity<Object> resolvePuzzle(@RequestBody Map fontes){
        return PuzzleResolucao.RealizaBusca(fontes);
    }

    @PostMapping("/embaralhar")
    public ResponseEntity<Object> embaralha(@RequestBody Map fonte){
        return PuzzleResolucao.embaralha(fonte);
    }
}
