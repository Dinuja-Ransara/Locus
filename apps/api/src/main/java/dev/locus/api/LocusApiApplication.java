package dev.locus.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class LocusApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(LocusApiApplication.class, args);
    }
}
